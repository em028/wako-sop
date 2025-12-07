import React from 'react';
import "./Sidebar.css";
// Sidebarコンポーネントは以下の4つのPropsを受け取ります
// 1. isOpen: サイドバーが開いているかどうかの真偽値
// 2. procedures: 表示する手順書（メニュー項目）のデータの配列
// 3. onSelectProcedure: メニュー項目を選択したときに実行する関数
// 4. onClose: サイドバーの外側（オーバーレイ）をクリックしたときに実行する関数
function Sidebar({ isOpen, procedures, onSelectProcedure, onClose }) {
  
  // メニュー項目がクリックされたときの処理
  const handleItemClick = (id) => {
    // 親コンポーネント（App.js）に選択されたIDを渡し、コンテンツを切り替える
    onSelectProcedure(id);
    // onSelectProcedure内でサイドバーを閉じる処理も行われる
  };
  
  return (
    <>
      {/* 1. サイドバー本体 
        isOpenがtrueの場合に 'is-open' クラスを適用し、CSSでスライド表示を制御します。
      */}
      <nav className={`sidebar ${isOpen ? 'is-open' : ''}`}>
        <ul className="procedure-list">
          {/* procedures配列をマップしてリスト項目を生成 */}
          {procedures.map((procedure) => (
            <li key={procedure.id} className="procedure-item">
              <button 
                className="procedure-link"
                onClick={() => handleItemClick(procedure.id)}
              >
                {procedure.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* 2. オーバーレイ（Sidebarが開いているときのみ表示される、背景を暗くする部分）
        is-open クラスが付与されたときのみ表示し、クリックでサイドバーを閉じます。
        これはモバイルアプリでよくある、画面外をタップしてメニューを閉じる動作を実現します。
      */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}
    </>
  );
}

export default Sidebar;
