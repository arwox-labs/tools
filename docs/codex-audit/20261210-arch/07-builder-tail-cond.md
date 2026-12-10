## Что сделано

Заменён только блок условия в [tail-guard](/root/workspaces/tools/bin/tail-guard:177).

## Что это значит

По умолчанию блок завершает проверку с кодом `1`; `TAIL_PERMISSIVE=1` включает предупреждение с кодом `0`. `TAIL_STRICT=1` также завершает проверку с ошибкой.

## Итог

Обе заданные пробы дали ожидаемый результат: `1` и `0`.

Новые строки (`sed -n '175,186p'`):

```bash
  esac
  if [[ -n $reason ]]; then
    if [[ ${TAIL_PERMISSIVE-} == 1 ]]; then
      printf 'TAIL-BLOCK: WARN %s\n' "$reason" >&2
    else
      printf 'TAIL-BLOCK: %s\n' "$reason" >&2
      [[ $previous_status -ne 0 ]] || previous_status=1
    fi
  fi
  exit "$previous_status"
}
trap check_terminal_block EXIT
```

**Дальнейшие шаги**

- Изменение реализовано; атомное bookkeeping остаётся за лидом.
