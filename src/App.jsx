import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ContentArea from './components/ContentArea';
// スタイリングファイル（例: App.css）は別途作成してください
import './App.css';

// 会社の作業手順書データを仮に定義
// 実際にはAPIから取得したり、別ファイルで管理します
const procedureData = [
  { id: 1, title: "PC初期設定手順", content: "電源を入れ、設定画面からWi-Fiを接続し..." },
  { id: 2, title: "社内チャットツールの使い方", content: "アカウントを作成し、部署ごとのグループに参加します..." },
  { id: 3, title: "備品発注申請の流れ", content: "申請書をダウンロードし、必要事項を記入後..." },
  { id: 4, title: "緊急時の連絡体制", content: "まずは直属の上司に連絡。不在の場合は..." },
];

function App() {
  // 1. サイドバーの開閉状態を管理するState
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 2. 現在表示している手順書のIDを管理するState
  // 初期表示として最初の項目のID（1）を設定
  const [currentProcedureId, setCurrentProcedureId] = useState(procedureData[0].id);

  // サイドバーを開閉するトグル関数
  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  // 手順書を選択する関数
  // Sidebarから呼び出され、選択されたIDをセットし、Sidebarを閉じる
  const selectProcedure = (id) => {
    setCurrentProcedureId(id);
    setIsSidebarOpen(false); // 項目を選択したらサイドバーを閉じる
  };
  
  // 現在のIDに対応する手順書の内容を検索
  const currentContent = procedureData.find(item => item.id === currentProcedureId);

  return (
    <div className="app-container">
      {/* 1. 固定ヘッダー */}
      {/* isSidebarOpenの状態と開閉関数を渡す */}
      <Header 
        companyName="〇〇株式会社" 
        onMenuButtonClick={toggleSidebar} 
        isSidebarOpen={isSidebarOpen}
      />
      
      {/* 2. スライドメニュー（サイドバー） */}
      {/* isSidebarOpenの状態と手順書リスト、選択関数を渡す */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        procedures={procedureData} 
        onSelectProcedure={selectProcedure}
        // サイドバーの外側をクリックして閉じるための関数も渡しておくと便利
        onClose={toggleSidebar}
      />
      
      {/* 3. メインコンテンツエリア */}
      {/* 選択された手順書の内容を渡す */}
      <main className="main-content">
        <ContentArea content={currentContent} />
      </main>
      
    </div>
  );
}

export default App;
