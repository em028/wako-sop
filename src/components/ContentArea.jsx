import React from 'react';
import "./ContentArea.css";
// ContentAreaコンポーネントは以下の1つのPropsを受け取ります
// 1. content: 現在選択されている手順書のデータオブジェクト (例: { id: 1, title: "...", content: "..." })
function ContentArea({ content }) {
  
	const SelectedContent = content.content;
  // contentが存在しない場合は、読み込み中や初期メッセージを表示します
  if (!content) {
    return (
      <div className="content-area">
        <h2 className="content-title">手順書を選択してください</h2>
        <p className="content-text">左上のメニューボタンから確認したい作業手順書を選んでください。</p>
      </div>
    );
  }

  // contentが存在する場合、タイトルと本文を表示
  return (
    <div className="content-area">
      {/* 手順書のタイトル */}
      <h2 className="content-title">{content.title}</h2>
      
      {/* 手順書の本文（段落などで構成される想定） */}
      {/* 💡 注意点：content.content がプレーンテキストではない（HTMLタグを含む）場合、
        セキュリティリスクを理解した上で dangerouslySetInnerHTML を使用する必要がある場合があります。
        ここでは安全なプレーンテキストとして扱います。
      */}

			<SelectedContent />
      {/* 作業手順書が長い場合は、必要に応じて、
        この下に画像やステップバイステップのリストなどの情報を追加表示できます。
      */}
    </div>
  );
}

export default ContentArea;
