import React from 'react';
import "./Header.css";
// Headerコンポーネントは以下の3つのPropsを受け取ります
// 1. companyName: 会社名を表示するための文字列
// 2. onMenuButtonClick: メニューボタンがクリックされたときに実行する関数 (サイドバーの開閉をトグルする関数)
// 3. isSidebarOpen: 現在サイドバーが開いているかどうかの真偽値
function Header({ companyName, onMenuButtonClick, isSidebarOpen }) {
  return (
    // ヘッダー部全体を固定するためのコンテナ
    <header className="header-container">
      
      {/* 会社名を表示するエリア */}
      <h1 className="company-name">{companyName}</h1>
      
      {/* ハンバーガーメニューボタン */}
      <button 
        className={`menu-button ${isSidebarOpen ? 'is-open' : ''}`}
        onClick={onMenuButtonClick}
        aria-label={isSidebarOpen ? 'メニューを閉じる' : 'メニューを開く'}
      >
        {/*
          メニューボタンのアイコン部分
          isSidebarOpenの状態によって、ハンバーガーアイコン（三本線）
          または閉じるアイコン（X印）に切り替えるためのCSSクラスを適用します。
          ここでは分かりやすくするために、<div>タグで構成する例を示します。
        */}
        <div className="menu-icon">
          <span className="icon-line line-1"></span>
          <span className="icon-line line-2"></span>
          <span className="icon-line line-3"></span>
        </div>
      </button>
      
    </header>
  );
}

export default Header;
