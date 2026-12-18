const A = document.getElementById('app');

function go(t, el) {
  document.querySelectorAll('.ni').forEach(x => x.classList.remove('on'));
  if(el) el.classList.add('on');
  if(t === 'pos') {
    A.innerHTML = `<div class="ttl">Position Size Calculator</div><div class="sub">Calculate exact lot size & units to protect your capital</div>
      <div class="card">
        <label>Account Balance ($)</label><input type="number" id="bal" value="10000">
        <label>Risk Percentage (%)</label><input type="number" id="risk" value="1" step="0.1">
        <label>Stop Loss (Pips / Points)</label><input type="number" id="sl" value="25">
        <label>Pip Value per Standard Lot ($)</label><input type="number" id="pv" value="10">
        <button class="btn" onclick="calcPos()">CALCULATE POSITION</button>
        <div class="res-grid" id="pos-res"></div>
      </div>`;
    calcPos();
  } else if(t === 'rr') {
    A.innerHTML = `<div class="ttl">Risk / Reward & Winrate</div><div class="sub">Find your exact break-even winrate & profit target</div>
      <div class="card">
        <label>Entry Price ($)</label><input type="number" id="ent" value="100" step="0.01">
        <label>Stop Loss Price ($)</label><input type="number" id="slp" value="95" step="0.01">
        <label>Take Profit Price ($)</label><input type="number" id="tpp" value="115" step="0.01">
        <button class="btn" onclick="calcRR()">ANALYZE SETUP</button>
        <div class="res-grid" id="rr-res"></div>
      </div>`;
    calcRR();
  } else if(t === 'comp') {
    A.innerHTML = `<div class="ttl">Compounding Growth Simulator</div><div class="sub">Project account growth over consecutive winning trades</div>
      <div class="card">
        <label>Starting Capital ($)</label><input type="number" id="sc" value="1000">
        <label>Gain per Trade (%)</label><input type="number" id="gp" value="3">
        <label>Number of Trades</label><input type="number" id="nt" value="20">
        <button class="btn" onclick="calcComp()">SIMULATE GROWTH</button>
        <div id="comp-res" style="margin-top:12px"></div>
      </div>`;
    calcComp();
  } else if(t === 'rules') {
    A.innerHTML = `<div class="ttl">Pro Risk Management Rules</div><div class="sub">Golden rules used by institutional traders</div>
      <div class="card">
        <div class="row-item"><span>Max Risk per Trade</span><b style="color:#00E676">1.0% - 2.0%</b></div>
        <div class="row-item"><span>Max Daily Drawdown</span><b style="color:#FF5252">3.0% - 5.0%</b></div>
        <div class="row-item"><span>Minimum Risk/Reward</span><b style="color:#FFD54F">1 : 2.0</b></div>
        <div class="row-item"><span>Revenge Trading</span><b style="color:#FF5252">STRICTLY FORBIDDEN</b></div>
        <div class="row-item" style="border:none"><span>Stop Loss Placement</span><b style="color:#00E676">BEFORE ENTRY</b></div>
      </div>`;
  }
}

function calcPos() {
  let b = parseFloat(document.getElementById('bal').value)||0;
  let r = parseFloat(document.getElementById('risk').value)||0;
  let s = parseFloat(document.getElementById('sl').value)||1;
  let p = parseFloat(document.getElementById('pv').value)||10;
  let riskUsd = b * (r / 100);
  let lots = riskUsd / (s * p);
  let mini = lots * 10;
  let micro = lots * 100;
  document.getElementById('pos-res').innerHTML = `
    <div class="res-box"><div class="res-lbl">RISK AMOUNT</div><div class="res-val" style="color:#FF5252">$${riskUsd.toFixed(2)}</div></div>
    <div class="res-box"><div class="res-lbl">STANDARD LOTS</div><div class="res-val">${lots.toFixed(2)}</div></div>
    <div class="res-box"><div class="res-lbl">MINI LOTS (0.1)</div><div class="res-val" style="color:#4FC3F7">${mini.toFixed(2)}</div></div>
    <div class="res-box"><div class="res-lbl">MICRO LOTS (0.01)</div><div class="res-val" style="color:#FFD54F">${micro.toFixed(1)}</div></div>`;
}

function calcRR() {
  let e = parseFloat(document.getElementById('ent').value)||0;
  let s = parseFloat(document.getElementById('slp').value)||0;
  let t = parseFloat(document.getElementById('tpp').value)||0;
  let risk = Math.abs(e - s);
  let reward = Math.abs(t - e);
  let ratio = risk > 0 ? (reward / risk) : 0;
  let be = ratio > 0 ? (100 / (1 + ratio)) : 0;
  document.getElementById('rr-res').innerHTML = `
    <div class="res-box"><div class="res-lbl">RISK / REWARD</div><div class="res-val">1 : ${ratio.toFixed(2)}</div></div>
    <div class="res-box"><div class="res-lbl">BREAK-EVEN WINRATE</div><div class="res-val" style="color:#FFD54F">${be.toFixed(1)}%</div></div>`;
}

function calcComp() {
  let c = parseFloat(document.getElementById('sc').value)||0;
  let g = (parseFloat(document.getElementById('gp').value)||0) / 100;
  let n = parseInt(document.getElementById('nt').value)||0;
  let fin = c * Math.pow(1 + g, n);
  let prof = fin - c;
  document.getElementById('comp-res').innerHTML = `
    <div class="res-grid">
      <div class="res-box"><div class="res-lbl">FINAL BALANCE</div><div class="res-val">$${fin.toFixed(2)}</div></div>
      <div class="res-box"><div class="res-lbl">TOTAL PROFIT</div><div class="res-val" style="color:#4FC3F7">+$${prof.toFixed(2)}</div></div>
    </div>`;
}

go('pos');
            
