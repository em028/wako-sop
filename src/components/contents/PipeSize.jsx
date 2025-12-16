import React from 'react';
import "./PipeSize.css";
const PipeSize = () => (
<>
	<div className="pipe-size-table-container">
    <table>
        <thead>
            <tr>
                <th>A呼称 (mm)</th>
                <th>B呼称 (インチ)</th>
                <th>俗称</th>
                <th>外径 (mm)</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>6A</td>
                <td>1/8B</td>
                <td>1分 (いちぶ)</td>
                <td>10.5</td>
            </tr>
            <tr>
                <td>8A</td>
                <td>1/4B</td>
                <td>2分 (にぶ)</td>
                <td>13.8</td>
            </tr>
            <tr>
                <td>10A</td>
                <td>3/8B</td>
                <td>3分 (さんぶ)</td>
                <td>17.3</td>
            </tr>
            <tr>
                <td>15A</td>
                <td>1/2B</td>
                <td>4分 (よんぶ) / 半インチ</td>
                <td>21.7</td>
            </tr>
            <tr>
                <td>20A</td>
                <td>3/4B</td>
                <td>6分 (ろくぶ)</td>
                <td>27.2</td>
            </tr>
            <tr>
                <td>25A</td>
                <td>1B</td>
                <td>1インチ</td>
                <td>34.0</td>
            </tr>
            <tr>
                <td>32A</td>
                <td>1 1/4B</td>
                <td>インチ2分 (インチにぶ)</td>
                <td>42.7</td>
            </tr>
            <tr>
                <td>40A</td>
                <td>1 1/2B</td>
                <td>インチ半 (インチはん)</td>
                <td>48.6</td>
            </tr>
            <tr>
                <td>50A</td>
                <td>2B</td>
                <td>2インチ</td>
                <td>60.5</td>
            </tr>
            <tr>
                <td>65A</td>
                <td>2 1/2B</td>
                <td>2インチ半 (にインチはん)</td>
                <td>76.3</td>
            </tr>
            <tr>
                <td>80A</td>
                <td>3B</td>
                <td>3インチ</td>
                <td>89.1</td>
            </tr>
	        </tbody>
  	  </table>
	</div>
	<div>
		<h3>シールテープの巻き方</h3>
		<p className="pipe-size-p">ネジ山の2つ目（先端の方）から2周づつ巻いてく感じ（実際はちょとづつスライドしていきますが）。エンドの方もネジ山2つ目くらい残して巻くイメージです。理由としては、ネジ山の始めから巻くとねじ込んだ時に余分なシールテープが配管内にゴミとして紛れ込む事と、ねじ込む時に先端の方から巻いている方がシールテープの巻方向と同じにしているので剥がれ辛いという事らしいです。</p>
		<h3>シール剤（主にヘルメチック）の塗り方</h3>
		<p className="pipe-size-p">ネジ山にまんべんなく塗りますが、注文点としてはネジ山に余分なシール剤はなくネジ溝をキチンと埋めているイメージです。上手い人が塗った物と下手な人が塗った物とでは、見た目も上手い人が塗った物の方が綺麗ですね。</p>
	</div>
</>
);

export {PipeSize};
