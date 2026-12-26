# AGENTS.md

## 本番・開発版のヘッダー表示（2026-12-26）
- main / 本番配信の通常ヘッダーではアプリ版番号（例 v1.2.1）、開発環境バッジ、更新履歴への版表示ボタンを出さない。通常のタイトル・操作UIは維持する。
- develop / 明示された開発プレビューに限り、環境名（DEV / PREVIEW）と実際のバージョンをヘッダーに表示し、本番と識別できるようにする。ビルド時の信頼できるブランチ／環境メタデータを使用。未知環境は開発扱いにしない。ViteのPRODフラグだけやURL文字列だけで判定しない。
- 設定最下部のバージョン・SHA・更新時刻・変更履歴・version.json、チャット内の版報告は本番を含め維持する。既存の共通コンポーネント／デザイントークンを再利用する。
- 本番・develop・不明環境の表示差を確認する。規約変更を含む各変更のdevelopマージには従来どおり明示承認が必要。正本: https://github.com/emar27181/web-pattern-lab/blob/develop/docs/RULES.md


## 最優先：developマージは毎回ユーザー承認（2026-12-24）
実装・修正・規約変更の区切りごとに、作業ブランチまたは既存 integration で検証・コミット・pushまで行う。変更点、バージョン、SHA、検証・未確認事項を報告し、必ず「developにマージしますか？」と質問して停止する。対象変更への明示承認後のみ develop へのマージ・直接push・昇格・配信を許可する。追加変更は再確認。「見たい」「リンク」「続けて」、過去の包括承認、定時タスクは承認の代用にしない。/preview・/deploy develop は既存状態の確認と承認依頼まで。無人実行は作業ブランチ/integrationまで、自動develop昇格は禁止。旧自律統合・毎回develop反映・旧例外より本節を優先。Hit Flow / MD2D を含め、既存の作業ブランチ方式、CI・本番リリース承認・安全ゲートは維持する。正本: [共通規約](https://github.com/emar27181/web-pattern-lab/blob/integration/docs/RULES.md)。



## 開発報告ではバージョンを必ず明記（2026-12-24・必須）
実装・進捗・修正・完了・developリンク・/preview報告には正本の版番号、develop HEAD短縮SHA、コード更新日時(JST)、固定develop URL、実配信版/SHAと一致状態、変更URL、検証/未確認事項を必ず明記。未採番・未確認はそのまま表示し、integration未昇格の版は別記。HEAD一致の証拠なしに最新配信としない。正本: [共通開発ルール](https://github.com/emar27181/web-pattern-lab/blob/integration/docs/RULES.md)。既存CI・配信・main承認は変更しない。
