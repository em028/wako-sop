import React from 'react';
import "./BoltSize.css";

const BoltSize = () => (
<>
	<div className="bolt-size-table">
    <table>
        <thead>
            <tr>
                <th>ボルトの呼び径 (d)</th>
                <th>六角ボルト 二面幅 (S) [mm]</th>
                <th>六角穴付きボルト 六角穴サイズ (s) [mm]</th>
            </tr>
        </thead>
        <tbody>
            <tr><td>M3</td><td>5</td><td>2</td></tr>
            <tr><td>M4</td><td>7</td><td>3</td></tr>
            <tr><td>M5</td><td>8</td><td>4</td></tr>
            <tr><td>M6</td><td>10</td><td>5</td></tr>
            <tr><td>M8</td><td>13</td><td>6</td></tr>
            <tr><td>M10</td><td>16</td><td>8</td></tr>
            <tr><td>M12</td><td>18</td><td>10</td></tr>
            <tr><td>M14</td><td>21</td><td>12</td></tr>
            <tr><td>M16</td><td>24</td><td>14</td></tr>
            <tr><td>M18</td><td>27</td><td>14</td></tr>
            <tr><td>M20</td><td>30</td><td>17</td></tr>
            <tr><td>M22</td><td>32</td><td>17</td></tr>
            <tr><td>M24</td><td>36</td><td>19</td></tr>
            <tr><td>M27</td><td>41</td><td>19</td></tr>
            <tr><td>M30</td><td>46</td><td>22</td></tr>
        </tbody>
    </table>
	</div>
  <div className="note">
    <p>※ この一覧表はJIS規格（日本産業規格）に基づいています。</p>
    <p>※ 古い規格品や特殊なボルトでは寸法が異なる場合がありますので、現物やメーカーの技術資料もご確認ください。</p>
  </div>
</>
);

export {BoltSize};
