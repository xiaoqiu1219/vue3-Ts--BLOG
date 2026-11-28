/** 小游戏配置 — GamesHub 数据源。name/desc 为 i18n key，difficulty 为机器值。 */

// 静态 HTML 小游戏统一放在 public/games/ 下，通过 BASE_URL 拼接路径以兼容生产 base 配置
const baseUrl = import.meta.env.BASE_URL

export interface GameItem {
  id: string
  /** i18n key */
  name: string
  /** i18n key */
  desc: string
  icon: string
  path: string
  color: string
  /** 难度机器值，渲染时用 t('games.diff.<value>') 翻译 */
  difficulty: 'easy' | 'medium' | 'hard'
  /** 是否已上线 */
  online: boolean
  /** 外部链接（静态 HTML 游戏等），存在时用 <a> 超链接新窗口打开，而非路由跳转 */
  external?: boolean
}

export const games: GameItem[] = [
  {
    id: 'whack-mole',
    name: 'games.whackMole',
    desc: 'games.whackMoleDesc',
    icon: '🔨',
    path: '/games/whack-mole',
    color: '#f59e0b',
    difficulty: 'easy',
    online: true,
  },
  {
    id: 'guess-number',
    name: 'games.guessNumber',
    desc: 'games.guessNumberDesc',
    icon: '🔢',
    path: '/games/guess-number',
    color: '#06b6d4',
    difficulty: 'easy',
    online: true,
  },
  {
    id: 'sparkle-piggy-spa',
    name: 'games.sparklePiggySpa',
    desc: 'games.sparklePiggySpaDesc',
    icon: '🐷',
    path: `${baseUrl}games/sparkle-piggy-spa.html`,
    color: '#ec4899',
    difficulty: 'easy',
    online: true,
    external: true,
  },
  // 后续新增游戏在此追加
]