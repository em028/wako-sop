import React from 'react';
import "./AllAnchor.css";

const AllAnchor = () => (
<>
	<div className="anchor-table-container">
    <table className="anchor-drill-guide">
      <thead>
        <tr>
          <th>オールアンカーの呼び径</th>
          <th>下穴ドリル径（目安）</th>
          <th>推奨下穴深さの目安</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>M6・1/4</td>
          <td>6.4 mm</td>
          <td>埋込長 + 5～10mm</td>
        </tr>
        <tr>
          <td>M8・5/16</td>
          <td>8.5 mm</td>
          <td>埋込長 + 5～10mm</td>
        </tr>
        <tr>
          <td className="recommended-size">M10</td>
          <td className="recommended-size">10.5 mm</td>
          <td>埋込長 + 5～10mm</td>
        </tr>
        <tr>
          <td className="recommended-size">3/8</td>
          <td className="recommended-size">10.0 mm</td>
          <td>埋込長 + 5～10mm</td>
        </tr>
        <tr>
          <td>M12・1/2</td>
          <td>12.7 mm</td>
          <td>埋込長 + 5～10mm</td>
        </tr>
        <tr>
          <td className="recommended-size">M16</td>
          <td className="recommended-size">17.0 mm</td>
          <td>埋込長 + 5～10mm</td>
        </tr>
        <tr>
          <td>M20</td>
          <td>21.5 mm</td>
          <td>埋込長 + 5～10mm</td>
        </tr>
      </tbody>
    </table>
		<div className="note">
			<p>施工方法</p>
			<p>1・下穴を開ける（下穴の深さは「全長-ナットの厚さ=それ以上」で、例えば全長が70mm、ナットの厚みが10mmだとすれば「70mm-10mm=60mm以上」の深さが必要且つブラケット等がある場合はその差分マイナスする）</p>
			<p>2・アンカーを打つ前に、ナットをネジ山の先端から2山目くらいまでに調整する。</p>
			<p>3・芯棒の頭部が本体の頂部に接するまで打ち込む。（アンカーの回りに障害物があって叩きづらい場合、もう一つハンマーを使ってオールアンカーの頭に添えれば叩きやすいです）</p>
			<p>4・ナットを締め込んで完了。</p>
		</div>
	</div>
</>
);

export {AllAnchor};
