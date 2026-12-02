import test from "node:test"
import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { classify, detectTails } from "./detect.js"

const has = (text, prefix) => detectTails(text).some((reason) => reason.startsWith(`${prefix}:`))

test("allows the real owner-action acceptance marker from the corpus", () => {
  assert.deepEqual(detectTails("⚪ Ротация ключа из `lockdown-secrets.env` — проверяет владелец, потому что значение попало в удалённый артефакт до его удаления; это контур `system/services/proxy-manager`, вне kint."), [])
})

test("flags the real partial result from the corpus", () => {
  assert.ok(has("✅ Итог: 2 из 5 пройдено, 3 из 5 провалено — проверить можно, открыв указанные строки", "PARTIAL-RESULT"))
})

test("notes a real unfinished verification caused by unavailable payment", () => {
  const result = classify("Да, здесь я закончил: единственное, что осталось непроверенным, это переход в «Оплату» на реальной оплате, потому что оплат ещё не было.")
  assert.deepEqual(result.block, [])
  assert.ok(result.note.some((reason) => reason.startsWith("NOTE:")))
})

test("flags the real open-items heading from the corpus", () => {
  assert.ok(has("## Что осталось — следующие пункты", "REMAINING-HEADING"))
})

test("notes an open limitation caused by an external token", () => {
  const result = classify("Открытое ограничение, не скрываю: Telegram-алерт сработает только если в настройках есть токен.")
  assert.deepEqual(result.block, [])
  assert.ok(result.note.some((reason) => reason.startsWith("NOTE:")))
})

test("flags a real checkpoint without owner action from the corpus", () => {
  assert.ok(has("Контрольная точка: закрыть чужой тик `kint-b24-m30` после завершения pid 3209048.", "CHECKPOINT-OWNER"))
})

test("allows a checkpoint that assigns the decision to the owner", () => {
  assert.deepEqual(detectTails("Контрольная точка: решение владельца — по 19 старым PR: слить или закрыть."), [])
})

test("allows the owner checkpoint that says the owner issues a token", () => {
  assert.deepEqual(classify("Контрольная точка: владелец выдаёт токен"), { block: [], note: [] })
})

test("blocks a checkpoint that assigns an action to the agent", () => {
  assert.equal(detectTails("Контрольная точка: агент удалит карантин").length, 1)
  assert.ok(has("Контрольная точка: агент удалит карантин", "CHECKPOINT-OWNER"))
})

test("routes externally caused remaining verification to notes", () => {
  assert.deepEqual(classify("Единственное, что осталось непроверенным — потому что оплат ещё не было."), {
    block: [],
    note: ["NOTE: SUSPICIOUS: Единственное, что осталось непроверенным — потому что оплат ещё не было."],
  })
})

test("routes external secret restrictions to notes", () => {
  assert.equal(classify("Осталось проверить значения я не читал — секрет.").block.length, 0)
  assert.equal(classify("Осталось проверить значения я не читал — секрет.").note.length, 1)
})

test("flags a real checkpoint followed by a list from the corpus", () => {
  assert.ok(has("Контрольная точка: решение владельца — по 19 старым PR `tools-dzi`: слить или закрыть.\n\n- Сверить варианты", "CHECKPOINT-LIST"))
})

test("flags a real in-progress statement from the corpus", () => {
  assert.equal(classify("Закрепление модели (session guard): доступ к API сессии не выдан. Продолжаю без него.").block.length, 0)
  assert.equal(classify("Закрепление модели (session guard): доступ к API сессии не выдан. Продолжаю без него.").note.length, 1)
})

test("flags each required remnant wording", () => {
  for (const text of ["Остаток: удалить карантин", "Не успел проверить", "Не доделал пункт", "Оставлено на следующий ход", "Оставлю на следующий ход", "Не буду делать это", "Продолжу позже", "## Next steps", "## Не доделано", "## Не сделано", "## Не закрыто", "## TODO"]) assert.ok(detectTails(text).length, text)
  for (const text of ["Осталось: удалить карантин", "Работа остаётся", "Не закрыт тикет", "Не завершена проверка", "Задача отложена", "deferred"]) assert.equal(detectTails(text).length, 0, text)
})

test("status «В работе» is a note, not a block", () => {
  assert.equal(classify("Сделка в статусе «В работе».").block.length, 0)
})

test("Отложенная отправка заблокирована is a note, not a block", () => {
  const result = classify("Отложенная отправка заблокирована.")
  assert.equal(result.block.length, 0)
  assert.equal(result.note.length, 1)
})

test("detects exactly the two expected corpus files", () => {
  const corpus = "/root/workspaces/projects/.agent-work/tails-20261202/corpus"
  const found = readdirSync(corpus).filter((name) => detectTails(readFileSync(join(corpus, name), "utf8")).length > 0).sort()
  assert.deepEqual(found, ["ses_dd3fd782fffehzl1PIob7ZXz6P.txt", "ses_ddc6611bdffexyqibn2xQiTaq9.txt"])
})

test("allows an acceptance marker that says what the owner will do", () => {
  assert.deepEqual(detectTails("⚪ Владелец проверит ротацию ключа после релиза."), [])
})

test("does not flag the requested clean gate summary", () => {
  assert.deepEqual(detectTails("✅ Гейт 0 0, тесты 12/12 pass"), [])
})

test("does not flag ordinary completed work", () => {
  assert.deepEqual(detectTails("Готово. Все проверки прошли, ошибок нет."), [])
})

test("ignores tail-like text inside fenced code", () => {
  assert.deepEqual(detectTails("Готово.\n```text\nОсталось: удалить карантин\n```"), [])
})

test("ignores tail-like text inside inline code", () => {
  assert.deepEqual(detectTails("Пример команды: `Осталось: удалить карантин`. Готово."), [])
})

test("does not match PARTIALLY_PAID from corpus data", () => {
  assert.deepEqual(detectTails("Сделка в статусе PARTIALLY_PAID."), [])
})

test("limits in-progress detection to the last five lines", () => {
  assert.deepEqual(detectTails("Продолжаю работу.\nстрока 2\nстрока 3\nстрока 4\nстрока 5\nГотово."), [])
})
