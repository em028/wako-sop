import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ContentArea from './components/ContentArea';
// スタイリングファイル（例: App.css）は別途作成してください
import {Menu} from "./components/contents/Menu.jsx";
import {PipeSize} from "./components/contents/PipeSize.jsx";
import {BoltSize} from "./components/contents/BoltSize.jsx";
import {TapSize} from "./components/contents/TapSize.jsx";
import {AllAnchor} from "./components/contents/AllAnchor.jsx";
import {Etc} from "./components/contents/Etc.jsx";
import './App.css';

// 会社の作業手順書データを仮に定義
// 実際にはAPIから取得したり、別ファイルで管理します
const procedureData = [
  { id: 1, title: "メニュー", content: Menu },
  { id: 2, title: "配管サイズ対応表", content: PipeSize },
  { id: 3, title: "ボルトサイズ一覧表", content: BoltSize },
  { id: 4, title: "下穴径一覧表 (mm)", content: TapSize },
  { id: 5, title: "オールアンカー下穴ドリル径", content: AllAnchor },
  { id: 6, title: "etc...", content: Etc },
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
        companyName="㈲和光工業ハリガミーズ" 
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
