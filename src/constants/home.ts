// 大見出し。外側が PC の行、内側はスマホで折り返す単位
export const HOME_HEADLINE = [
  ["DEVELOPER", "AND LEADER"],
  ["WHO CHANGES", "THE WORLD"],
]

export const HOME_NAME = "TAKAHASHI KIHIRO"

export const HOME_PROFILE = {
  school: "さいたまIT・WEB専門学校",
  department: "高度専門士情報技術科 (4年生)",
  interests: "ガジェット / AI駆動開発 / コミュニティ・テックイベント参加",
  certifications: "基本情報技術者 / 情報セキュリティマネジメント",
}

export const HERO_IMAGE = {
  src: "/images/profile.jpg",
  // 透過切り抜き PNG に差し替えたら true にする（角丸の枠がなくなる）
  cutout: false,
}

export const CAPABILITY = {
  title: "What can I do?",
  body: "Webアプリを設計から実装まで作りつつ、プロジェクトマネージャーとしてチームを引っ張る側にも立ちます。リアルタイム演出のシステムやAI駆動開発など、手を動かしながら新しいことに挑戦しています。",
}

// 画像を public/images/ に置いてパスを書くと表示される。null の間は仮枠
export const CAPABILITY_IMAGE: string | null = "/images/sprite40_t60.png"

// 右下のクリスマスツリー。画像を public/images/ に置いてパスを書くと表示される。null の間は仮枠
export const CHRISTMAS_TREE_IMAGE: string | null = "/images/ctree.png"
