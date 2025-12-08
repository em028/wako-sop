import React from 'react';
import "./TapSize.css";

const TapSize = () => (
<>
	<div className="table-container">
    <table>
        <thead>
            <tr>
                <th rowspan="2">呼び径</th>
                <th colspan="2">並目ねじ</th>
                <th colspan="2">細目ねじ</th>
            </tr>
            <tr>
                <th>ピッチ</th>
                <th>下穴径</th>
                <th>ピッチ</th>
                <th>下穴径</th>
            </tr>
        </thead>
        <tbody>
            <tr><td><strong>M3</strong></td><td>0.5</td><td>2.5</td><td>0.35</td><td>2.7</td></tr>
            <tr><td><strong>M4</strong></td><td>0.7</td><td>3.3</td><td>0.5</td><td>3.5</td></tr>
            <tr><td><strong>M5</strong></td><td>0.8</td><td>4.2</td><td>0.5</td><td>4.5</td></tr>
            <tr><td><strong>M6</strong></td><td>1.0</td><td>5.0</td><td>0.75</td><td>5.3</td></tr>
            <tr><td><strong>M8</strong></td><td>1.25</td><td>6.8</td><td>1.0</td><td>7.0</td></tr>
            <tr><td><strong>M10</strong></td><td>1.5</td><td>8.5</td><td>1.25</td><td>8.8</td></tr>
            <tr><td><strong>M12</strong></td><td>1.75</td><td>10.2</td><td>1.5</td><td>10.5</td></tr>
            <tr><td><strong>M14</strong></td><td>2.0</td><td>12.0</td><td>1.5</td><td>12.5</td></tr>
            <tr><td><strong>M16</strong></td><td>2.0</td><td>14.0</td><td>1.5</td><td>14.5</td></tr>
            <tr><td><strong>M18</strong></td><td>2.5</td><td>15.5</td><td>1.5</td><td>16.5</td></tr>
            <tr><td><strong>M20</strong></td><td>2.5</td><td>17.5</td><td>1.5</td><td>18.5</td></tr>
        </tbody>
    </table>
	</div>
</>
);

export {TapSize};
