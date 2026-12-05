#!/usr/bin/env bash
set -euo pipefail

root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd)
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT

cat > "$work/dig" <<'MOCK'
#!/usr/bin/env bash
set -eu
type=$4
name=$5
counter=$DNS_GUARD_STATE_DIR/$type.$name.calls
attempt=1
if [[ -f $counter ]]; then
    attempt=$(( $(<"$counter") + 1 ))
fi
printf '%s\n' "$attempt" > "$counter"

case $type:$name in
    A:*) expected=45.139.76.176; wrong=192.0.2.1; other=192.0.2.2 ;;
    NS:arwox.ru) expected=$'ns1.beget.pro.\nns2.beget.pro.' ;;
    NS:*)
        expected=$'ns1.timeweb.ru.\nns2.timeweb.ru.\nns3.timeweb.org.\nns4.timeweb.org.'
        wrong=$'ns1.example.\nns2.example.'
        other=$'ns1.example.\nns3.example.'
        ;;
    TXT:*) expected='"v=DMARC1; p=reject"'; wrong='"v=spf1 -all"'; other='"v=spf1 ~all"' ;;
esac

if [[ $type == "$TEST_TYPE" && $name == "$TEST_NAME" ]]; then
    case $TEST_SCENARIO:$attempt in
        timeout-ok:1|timeout:*|mixed:*)
            printf ';; communications error: timed out\n'
            exit 9
            ;;
        error-ok:1)
            printf '%s\n' "$wrong"
            exit 1
            ;;
        diagnostic:*)
            printf '  ;; diagnostic mentioning %s\n\n' "${expected//$'\n'/ }"
            exit 0
            ;;
        empty-ok:1) exit 0 ;;
        mismatch-ok:1|different:1|alert:*)
            if [[ $attempt == 2 ]]; then
                printf '%s\n' "$wrong" | tac
            else
                printf '%s\n' "$wrong"
            fi
            exit 0
            ;;
        different:2) printf '%s\n' "$other"; exit 0 ;;
    esac
fi
if [[ $TEST_SCENARIO == mixed && $type == "$TEST_TYPE" && $name == "$TEST_OTHER" ]]; then
    printf '%s\n' "$wrong"
else
    printf '%s\n' "$expected"
fi
MOCK

cat > "$work/curl" <<'MOCK'
#!/usr/bin/env bash
touch "$DNS_GUARD_STATE_DIR/curl-called"
exit 1
MOCK
chmod +x "$work/dig" "$work/curl"

fail() {
    printf 'FAIL %s %s %s — %s\n' "$type" "$name" "$scenario" "$1" >&2
    cat "$log" >&2
    exit 1
}

for type in A NS TXT; do
    case $type in
        A) name=b244.ru; other=io.b244.ru ;;
        NS) name=b244.ru; other=bx24dev.ru ;;
        TXT) name=_dmarc.b244.ru; other=_dmarc.bx24dev.ru ;;
    esac

    for scenario in timeout-ok error-ok empty-ok mismatch-ok timeout diagnostic different alert mixed; do
        state=$work/$type-$scenario
        mkdir "$state"
        log=$state/dns-guard.log
        last=$state/dns-guard.last
        printf 'ALERT earlier-run\n\n' > "$state/previous"
        cp -f "$state/previous" "$last"
        notify_env=/dev/null
        if [[ $scenario == mixed ]]; then
            notify_env=$work/missing.env
        fi

        PATH="$work:$PATH" DNS_GUARD_STATE_DIR="$state" DNS_GUARD_NOTIFY_ENV="$notify_env" \
            TEST_TYPE="$type" TEST_NAME="$name" TEST_OTHER="$other" TEST_SCENARIO="$scenario" \
            bash "$root/bin/dns-guard" || fail 'dns-guard returned nonzero'

        [[ $(<"$state/$type.$name.calls") == 2 ]] || fail 'expected exactly two attempts'
        [[ ! -e $state/curl-called ]] || fail 'notification attempted'

        case $scenario in
            timeout-ok|error-ok|empty-ok|mismatch-ok)
                grep -Eq ' OK \(.*\)$' "$log" || fail 'missing OK'
                if grep -Eq ' (SKIP|ALERT) ' "$log"; then fail 'unexpected SKIP or ALERT'; fi
                cmp -s <(printf 'OK\n') "$last" || fail 'missing OK state'
                ;;
            timeout|diagnostic|different)
                grep -Fq " SKIP $type $name" "$log" || fail 'missing SKIP'
                if grep -Eq ' (OK|ALERT) ' "$log"; then fail 'unexpected OK or ALERT'; fi
                cmp -s "$state/previous" "$last" || fail 'previous state changed'
                ;;
            alert)
                grep -Eq ' ALERT [[:xdigit:]]{64}$' "$log" || fail 'missing ALERT'
                grep -Fq "$type $name:" "$log" || fail 'missing confirmed mismatch details'
                if grep -Eq ' (OK|SKIP) ' "$log"; then fail 'unexpected OK or SKIP'; fi
                grep -Eq '^ALERT [[:xdigit:]]{64}$' "$last" || fail 'missing ALERT state'
                ;;
            mixed)
                [[ $(<"$state/$type.$other.calls") == 2 ]] || fail 'expected two attempts for the other domain'
                grep -Fq " SKIP $type $name" "$log" || fail 'missing SKIP'
                grep -Eq ' ALERT [[:xdigit:]]{64}$' "$log" || fail 'missing ALERT'
                grep -Fq "$type $other:" "$log" || fail 'missing mismatch details for the other domain'
                if grep -Fq "$type $name:" "$log"; then fail 'SKIP domain generated an ALERT'; fi
                cmp -s "$state/previous" "$last" || fail 'previous state changed'
                ;;
        esac
    done
done

printf 'PASS\n'
