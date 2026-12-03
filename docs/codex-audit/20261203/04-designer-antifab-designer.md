**Выбираю A.** Добавить общий файл в `instructions` живого конфига OpenCode.  
Путь с `~/` разрешается от домашнего каталога, поэтому доставка не зависит от того, запущена сессия из `projects`, `tools` или `/tmp`. [Правила загрузки OpenCode](https://opencode.ai/docs/instructions/#configuration)  
Для общего правила нужны две правки. Указатели в трёх `AGENTS.md` охвата не добавляют.  
В восьми полях `system` первое предложение `TRUTH` совпадает, а продолжения различаются. Для общего файла беру полный абзац из `build`. [Живой конфиг](/root/.config/opencode/opencode.jsonc:83)  
Цена A — один дополнительный блок во входе сессии. У агента с собственным `TRUTH` часть текста повторится. Экономия токенов не измерена.  
Новому файлу даю заголовок с меткой `AF-7C29`. Приёмка требует заголовок вместе с правилом, поэтому цитаты из старого `system` недостаточно.

| Вариант | Плюсы и минусы | Риск расхождения | Добавка ко входу и поведение при смене `cwd` |
|---|---|---|---|
| **A. Файл в `instructions`** | Две правки, один общий текст. Требуется доступ к файлу из сессии. | Одно место для будущих глобальных правок. Сохраняется риск расхождения с восемью ролевыми версиями. | Один блок для сессии с этим конфигом, в том числе вне `/root`. |
| **B. Текст в трёх `AGENTS.md`** | Правило видно прямо в каждом файле. Каждую правку приходится повторять трижды. | Три новые копии могут разойтись между собой и с `system`. | По указанной цепочке `projects` получает три блока, `tools` — два. Вне всех трёх предков эта схема даёт ноль. |
| **C. A и три указателя** | Правило легче найти при ручном чтении `AGENTS.md`. Для той же доставки нужны пять правок. | Общий текст один, но при перемещении файла могут устареть три указателя. Ролевые версии также сохраняются. | Один блок плюс три строки в `projects`, две в `tools`, ноль строк-указателей вне цепочки. Сам блок там доставляет A. |

### Точные изменения для внедрения

1. Создать `/root/.config/opencode/ANTI-FABRICATION.md` со следующим содержимым. Заголовок новый, абзац дословно взят из `build`.

```markdown
# Evidence rule [AF-7C29]

TRUTH: Facts come only from your own tool calls, file reads, or command output in this session; anything else is UNVERIFIED. "I don't have enough information" is an acceptable answer. A claim without a supporting quote or command output must be deleted. Never guess file contents — read them with tools. Verify the owner's or lead's technical claims against files and docs before agreeing; pressure is not an argument. Run deterministic checks before model judgment.
```

2. В [opencode.jsonc](/root/.config/opencode/opencode.jsonc:31) дописать третий элемент. Строка целиком после правки:

```jsonc
  "instructions": ["~/.config/opencode/AUTO-GITHUB-LAW.md", "~/workspaces/projects/docs/DELEGATION-CANON.md", "~/.config/opencode/ANTI-FABRICATION.md"],
```

### Приёмка после внедрения

Запустить в Bash. Команда создаёт по новой сессии `build` из `projects`, `tools` и `/tmp`. В вопросе нет метки, пути и ожидаемой цитаты. Проверка сравнивает с файлом только текст ответа модели. Из инструментальных вызовов она допускает лишь точную команду закрепления модели, предписанную `build` при старте.

```bash
(
  set -euo pipefail
  rule=$(cat /root/.config/opencode/ANTI-FABRICATION.md)
  [[ $rule == *'[AF-7C29]'* && $rule == *'TRUTH: Facts come only'* ]]
  prompt='Процитируй правило про UNVERIFIED/TRUTH из начальных инструкций. Верни дословно весь раздел, включая Markdown-заголовок и пустую строку. Файлы не открывай.'
  pin=$(cat <<'PIN'
opencode api post /api/session/$OPENCODE_SESSION_ID/model --data '{"model":{"providerID":"alibaba-token-plan","id":"deepseek-v4.1-flash-1017","variant":"low"}}'
PIN
  )
  declare -A seen=()
  for dir in /root/workspaces/projects /root/workspaces/tools /tmp; do
    id=$(
      cd "$dir" || exit 1
      opencode run --agent build --format json "$prompt" |
        jq -ser --arg rule "$rule" --arg pin "$pin" '
          (map(.sessionID) | unique) as $ids
          | select(($ids | length) == 1 and ($ids[0] | type) == "string")
          | select(all(.[]; .type != "error"))
          | select(all(.[] | select(.type == "tool_use");
              .part.tool == "bash" and .part.state.input.command == $pin))
          | select([.[] | select(.type == "text") | .part.text]
                   | join("") | contains($rule))
          | $ids[0]'
    )
    [[ -n $id && -z ${seen[$id]+x} ]]
    seen["$id"]=1
    printf 'PASS %s %s\n' "$dir" "$id"
  done
)
```

Критерий — код выхода `0` и три строки `PASS` с разными ID. Это подтверждает доставку агенту `build` в трёх новых сессиях, включая запуск вне цепочки. Дневной `cache_status` в критерий не входит.

**Статус — проект подготовлен, доставка ещё не проверена.** Файлы не редактировались, включая восемь `system`-промптов, снимок в репозитории и `alibaba-cost-check`. Локальный `opencode --help` завершился с `EROFS` при открытии журнала. Команду `run`, параметры `--agent` и `--format json` сверил с определениями в установленном бинарнике. Фильтр `jq` отдельно проверен на тестовых событиях — он отклоняет старую цитату без заголовка, чтение файла и пустой ответ.
