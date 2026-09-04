# Agent Tasks

你正在协助重建 2012 年东方 Project 同人桌游
《幻想郷闘乱記》。

本项目不是要求你凭常识“设计一个东方桌游”，
而是：

> 在证据明确程度允许的范围内恢复原系统，
> 对缺失部分使用隔离的 reconstruction 数据。

---

# 1. 第一优先级：实现游戏引擎

实现以下核心对象：

```text
Game
Player
Character
Location
Deck
Card
Equipment
Effect
Event
Die
```

建议：

```text
Game
├── players[]
├── board
│   ├── locations[6]
│   └── attack_ranges[3]
├── decks
│   ├── hakurei
│   ├── moriya
│   └── myourenji
├── current_player
├── phase
└── event_bus
```

---

# 2. Player 数据

```text
Player
├── id
├── character
├── revealed
├── damage
├── location
├── equipment[]
├── counters{}
├── flags{}
├── alive
└── victory_state
```

---

# 3. Character 数据

```text
Character
├── id
├── name
├── faction
├── hp
├── win_condition
├── reveal_condition
├── abilities[]
├── provenance
└── evidence[]
```

`unknown` 字段必须允许 `null`。

不要通过 fallback 自动填原版值。

---

# 4. 回合状态机

默认：

```text
TURN_START
  |
  v
MOVEMENT
  |
  v
LOCATION_ACTION
  |
  v
ATTACK
  |
  v
VICTORY_CHECK
  |
  v
TURN_END
```

- Movement 必须执行。
- Location Action 可以跳过。
- Attack 可以跳过。

---

# 5. 移动

默认重建：

```text
roll D6
roll D4

sum = D6 + D4
```

结果范围：

```text
2 ～ 10
```

当结果为：

```text
7
```

则：

```text
choose any other location
```

即玩家可以选择任意其他地点。

玩家不得因普通移动结果停留在原地点。

如果骰点对应当前位置：

```text
reroll
```

直到得到合法移动结果。

---

# 6. 攻击

攻击只能选择同一 `attack_range` 中的其他存活玩家。

默认攻击伤害：

```text
damage = abs(D6 - D4)
```

例如：

```text
D6 = 6
D4 = 2

damage = 4
```

以及：

```text
D6 = 3
D4 = 3

damage = 0
```

装备与技能可以注册 modifier。

最终伤害：

```text
damage >= 0
```

---

# 7. HP 与累计伤害

不要把 `damage` 当作 `current_hp`。

内部状态采用：

```text
damage = accumulated wounds
```

例如：

```text
character.hp = 11
player.damage = 7
```

意味着该玩家已经累计受到 7 点伤害。

死亡：

```text
damage >= hp
```

治疗：

```text
damage = max(0, damage - amount)
```

例如：

```text
damage = 7
heal = 2

new_damage = 5
```

---

# 8. 隐藏信息

服务端或 authoritative state 必须明确记录信息权限。

至少包括：

```text
identity visibility
faction visibility
card visibility
private investigation results
unused character identities
```

公开客户端不得看到：

```text
unrevealed character
unrevealed faction
secret investigation card text
unused character identities
private card information
```

建议至少支持以下 visibility：

```text
PUBLIC
OWNER_ONLY
SOURCE_AND_TARGET
SECRET
```

---

# 9. 命蓮寺卡

命蓮寺卡属于游戏的主要身份调查机制。

推荐交互：

```text
drawer draws card secretly
        |
        v
drawer reads card
        |
        v
drawer chooses target
        |
        v
target receives card secretly
        |
        v
target reads card
        |
        v
target resolves condition truthfully
        |
        v
publicly observable effect may occur
        |
        v
card discarded face-down
```

不得把命蓮寺卡文本公开显示给其他玩家。

例如某张重制测试调查牌可能表示：

```text
如果目标属于 Boss：
    target.damage += 1
否则：
    nothing happens
```

其他玩家只应该看到：

```text
某玩家受到1点伤害
```

而不应该直接看到：

```text
该玩家属于Boss
```

信息必须通过玩家自己推断获得。

---

# 10. 角色公开

Character 默认：

```text
revealed = false
```

角色主动或被动公开以后：

```text
revealed = true
```

公开不可逆。

即：

```text
false -> true
```

但不能：

```text
true -> false
```

多数主动角色能力应支持：

```text
requires_revealed = true
```

但是角色数据可以覆盖这一默认行为。

例如可能存在：

```text
ability usable while hidden
```

或者：

```text
cannot reveal unless condition X
```

因此不要把公开条件写死在引擎中。

---

# 11. 胜利条件

胜利条件不要硬编码成少数几个 enum。

推荐接口：

```text
WinCondition.evaluate(game, player)
```

原因是野次馬可能拥有高度不同的个人目标。

例如：

```text
survive_until_game_end
die_first
kill_n_players
kill_specific_target
collect_n_equipment
neighbor_wins
reach_damage_threshold
specific_faction_wins
specific_faction_loses
```

这些只是引擎能力示例，并不表示它们一定存在于原版。

游戏必须允许：

```text
winner_count > 1
```

即多个玩家同时胜利。

并且胜利判定最好在每次重大状态变化后执行：

```text
DAMAGE
DEATH
REVEAL
CARD_EFFECT
EQUIPMENT_CHANGE
TURN_END
```

而不是只在一整轮结束后检查。

---

# 12. Provenance Enforcement

加载 YAML 时必须保留历史考据状态。

如果字段：

```yaml
provenance: unknown
```

则该数据不能进入：

```text
original_mode
```

只能出现在：

```text
research UI
```

或者保持不可用。

如果：

```yaml
provenance: project_reconstruction
```

则游戏 UI 应能够显示：

```text
[重制规则]
```

如果：

```yaml
provenance: shadow_hunters_reconstruction
```

则显示类似：

```text
[基于原型规则恢复]
```

如果：

```yaml
provenance: original_secondary
```

则可以显示：

```text
[同期资料考证]
```

如果：

```yaml
provenance: original_confirmed
```

则可以显示：

```text
[原始资料确认]
```

这样未来新的考古资料进入仓库时：

```text
unknown
    ↓
original_secondary
    ↓
original_confirmed
```

可以逐渐升级，而不会污染历史数据。

---

# 13. Original Data 与 Reconstruction Data 必须隔离

推荐：

```text
data/
├── original/
│   ├── characters.yaml
│   ├── locations.yaml
│   └── decks.yaml
│
└── reconstruction/
    ├── characters.yaml
    ├── locations.yaml
    └── decks.yaml
```

其中：

```text
original/
```

只允许包含：

```text
ORIGINAL_CONFIRMED
ORIGINAL_SECONDARY
UNKNOWN
```

而：

```text
reconstruction/
```

允许：

```text
SHADOW_HUNTERS_RECONSTRUCTION
PROJECT_RECONSTRUCTION
```

运行测试版游戏时可以：

```text
merged_data =
    original_data
    + reconstruction_fallback
```

但是 reconstruction 数据不得写回 original 数据文件。

---

# 14. MVP

第一个可玩版本只需要：

```text
4～8人
6地点
D6+D4
三阵营
秘密身份
攻击
累计伤害
三牌库
装备
调查
公开身份
角色能力接口
个人胜利条件接口
多人同时获胜
```

暂时不要实现全部 22 名原版角色。

建议先创建：

```text
2 protagonist test characters
2 boss test characters
4 spectator test characters
```

所有测试角色必须明确命名：

```text
TEST_PROTAGONIST_A
TEST_PROTAGONIST_B

TEST_BOSS_A
TEST_BOSS_B

TEST_SPECTATOR_A
TEST_SPECTATOR_B
TEST_SPECTATOR_C
TEST_SPECTATOR_D
```

而不是冒充原版角色。

---

# 15. MVP 角色设计原则

测试角色只负责覆盖引擎能力。

例如：

```text
TEST_PROTAGONIST_A
HP: 11

Ability:
once_per_game
deal 2 damage to chosen player
```

测试：

```text
active ability
target selection
damage
once-per-game counter
```

例如：

```text
TEST_BOSS_A

Ability:
after successfully attacking,
heal 1 damage
```

测试：

```text
combat event listener
healing
conditional trigger
```

例如：

```text
TEST_SPECTATOR_A

Victory:
survive until another faction wins
```

测试：

```text
personal victory condition
multiple winners
```

这些能力不得被标记成原版。

---

# 16. 测试要求

需要至少覆盖以下测试。

## Movement

验证：

```text
D6 + D4 => 2～10
```

验证：

```text
7 => freely choose another location
```

验证：

```text
cannot remain at same location
```

---

## Range

假设：

```text
Range A:
    location_1
    location_2

Range B:
    location_3
    location_4
```

则：

```text
location_1 -> location_2
```

可以攻击。

```text
location_1 -> location_3
```

不能普通攻击。

---

## Damage

验证：

```text
damage = abs(d6 - d4)
```

测试：

```text
6,1 => 5
1,1 => 0
4,3 => 1
2,4 => 2
```

---

## Death

测试：

```text
damage == hp
=> dead
```

```text
damage > hp
=> dead
```

```text
damage == hp - 1
=> alive
```

---

## Healing

测试：

```text
damage = 5
heal = 2

=> damage = 3
```

以及：

```text
damage = 1
heal = 5

=> damage = 0
```

不得出现：

```text
damage = -4
```

---

## Hidden Identity

玩家 A 未公开。

其他玩家的 API payload 不得出现：

```text
character_id
faction
private_abilities
```

可以返回：

```json
{
  "player_id": "A",
  "revealed": false,
  "damage": 4,
  "location": "location_2",
  "equipment": []
}
```

玩家 A 自己可以看到自己的完整角色数据。

---

## Investigation

只允许：

```text
drawer
target
```

看到调查卡。

其他玩家不得看到卡面内容。

---

## Victory

必须允许：

```text
winner_count > 1
```

例如：

```text
Protagonist faction wins
+
Spectator personal condition satisfied
```

最终：

```text
winners = [
    protagonist_player,
    spectator_player
]
```

---

# 17. Event Driven Architecture

不要把所有能力写成大量：

```text
if character == ...
```

推荐：

```text
event_bus.emit(EVENT, context)
```

例如：

```text
ATTACK_DAMAGE
```

触发：

```text
equipment modifiers
character modifiers
temporary effects
location effects
```

然后得到：

```text
final_damage
```

角色和装备通过 listener 注册。

例如：

```text
CharacterAbility
    listens_to: AFTER_ATTACK
```

或者：

```text
EquipmentEffect
    listens_to: BEFORE_ATTACK_DAMAGE
```

这样以后恢复原版几十张卡牌时不需要不断修改核心引擎。

---

# 18. Effect DSL

推荐至少支持：

```text
DAMAGE
HEAL
MODIFY_DAMAGE
SET_DAMAGE

DRAW_CARD
DISCARD_CARD

GAIN_EQUIPMENT
LOSE_EQUIPMENT
STEAL_EQUIPMENT

MOVE
FORCED_MOVE

REROLL
MODIFY_DIE

REVEAL
PREVENT_REVEAL

EXTRA_TURN
SKIP_PHASE

SET_FLAG
CLEAR_FLAG

INCREMENT_COUNTER
DECREMENT_COUNTER
```

角色技能和卡牌尽可能使用数据配置，而不是硬编码。

---

# 19. Research Mode

建议程序另外实现一个：

```text
research mode
```

允许查看某个条目的：

```text
value
provenance
confidence
evidence
notes
TODO
```

例如：

```text
博丽灵梦
HP: 11

Provenance:
ORIGINAL_SECONDARY

Evidence:
PTT_2012_DISCUSSION
```

这样本项目不仅是游戏实现，也是一个考古数据库。

---

# 20. 严禁 Hallucination

遇到：

```text
unknown
needs_verification
TODO
```

不得：

> 根据角色设定推测……

不得：

> Shadow Hunters 里面对应角色是 X，所以原版肯定……

不得：

> 一般桌游都是这样，所以……

不得：

> 很可能，因此直接填入原版数据库……

必须保留：

```text
unknown
```

未知不是 bug。

对于历史重建项目：

```text
unknown > fabricated certainty
```

---

# 21. 新资料处理流程

获得新的：

```text
实物照片
说明书照片
旧网页
玩家记录
商品照片
```

以后执行：

```text
SOURCE ACQUISITION
        |
        v
VERIFY SOURCE DATE
        |
        v
IDENTIFY OBJECT
        |
        v
TRANSCRIBE FACT
        |
        v
WRITE SEMANTIC SUMMARY
        |
        v
ADD EVIDENCE
        |
        v
UPDATE CONFIDENCE
        |
        v
KEEP PREVIOUS REVISION
```

不要直接把图片中的完整版权文本长期复制进仓库。

应该保存：

```text
semantic effect
numbers
conditions
target restrictions
timing
provenance
```

---

# 22. Research Backlog

资料搜索优先级：

## P0

最重要：

```text
原版说明书
六张地点卡
22张角色卡
```

尤其要寻找：

```text
front photo
back photo
high resolution marketplace photo
old blog play report
old auction listing
```

---

## P1

完整恢复：

```text
19张命蓮寺卡
16张博麗神社卡
16张守矢神社卡
```

目标不是保存扫描件，而是恢复：

```text
card name
card type
timing
condition
effect
target
discard/equipment
provenance
```

---

## P2

寻找：

```text
FAQ
errata
3-player rules
balance revisions
printing differences
designer comments
play reports
```

---

# 23. 每获得一项资料后的更新规则

必须：

1. 转写事实；
2. 不整段复制原文；
3. 保存 semantic summary；
4. 添加 evidence；
5. 更新 provenance；
6. 保存 source URL / archive reference；
7. 保留旧 revision；
8. 对冲突资料做 conflict 标记。

例如：

```yaml
hp:
  value: 13
  provenance: original_secondary
  evidence:
    - source_A

conflicts:
  - source: source_B
    reported_value: 12
```

不要默默选择一个值。

---

# 24. 开发优先级

推荐：

```text
Phase 1
core engine

Phase 2
hidden information

Phase 3
generic cards/effects

Phase 4
MVP reconstruction game

Phase 5
historical data import

Phase 6
balance testing

Phase 7
UI / physical printable assets
```

不要因为原版卡表尚未完全恢复而阻塞引擎开发。

核心原则：

```text
Engine completeness
!=
Historical reconstruction completeness
```

两者应该并行进行。

---

# 25. 项目的核心原则

始终遵守：

```text
Historical fact
    !=
High-confidence reconstruction
    !=
Playable reconstruction
```

这三个层级必须在数据、代码和 UI 中保持可区分。

宁可留下：

```text
unknown
```

也不要制造一个看起来完整但实际上错误的“原版数据库”。
