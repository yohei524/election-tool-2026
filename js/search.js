/**
 * 選挙判断ツール 2026 - 選挙区検索
 */

let districts = null;
let uraganeData = null;

/**
 * データ読み込み
 */
async function loadData() {
  try {
    const [districtsRes, uraganeRes] = await Promise.all([
      fetch('data/districts.json'),
      fetch('data/uragane.json')
    ]);
    districts = await districtsRes.json();
    uraganeData = await uraganeRes.json();
  } catch (error) {
    console.error('データ読み込みエラー:', error);
  }
}

/**
 * 都道府県セレクト初期化
 */
function initPrefectureSelect() {
  const select = document.getElementById('prefecture-select');
  if (!select || !districts) return;

  districts.prefectures.forEach(pref => {
    const option = document.createElement('option');
    option.value = pref.code;
    option.textContent = pref.name;
    select.appendChild(option);
  });

  select.addEventListener('change', onPrefectureChange);
}

/**
 * 都道府県変更時
 */
function onPrefectureChange(e) {
  const prefCode = parseInt(e.target.value);
  const districtSelect = document.getElementById('district-select');
  const searchButton = document.getElementById('search-button');

  // 選挙区セレクトをリセット
  districtSelect.innerHTML = '<option value="">選挙区を選択</option>';

  if (!prefCode) {
    districtSelect.disabled = true;
    searchButton.disabled = true;
    return;
  }

  const pref = districts.prefectures.find(p => p.code === prefCode);
  if (!pref) return;

  // 選挙区オプションを追加
  for (let i = 1; i <= pref.districts; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.textContent = `${pref.name.replace(/[都道府県]$/, '')}${i}区`;
    districtSelect.appendChild(option);
  }

  districtSelect.disabled = false;
  districtSelect.addEventListener('change', onDistrictChange);
}

/**
 * 選挙区変更時
 */
function onDistrictChange(e) {
  const searchButton = document.getElementById('search-button');
  searchButton.disabled = !e.target.value;
}

/**
 * 裏金議員を検索
 */
function findUragane(prefName, districtNum) {
  if (!uraganeData || !uraganeData.members) return [];

  // 都道府県名から「都道府県」を除去
  const prefShort = prefName.replace(/[都道府県]$/, '');

  // 検索パターン（例：「東京24区」「埼玉14区」）
  const districtPattern = prefShort + districtNum + '区';

  return uraganeData.members.filter(member => {
    if (!member.district) return false;
    // 2026年に立候補する人のみ
    if (member.status2026 !== '立候補') return false;
    return member.district === districtPattern;
  });
}

/**
 * 政党のCSSクラスを取得
 */
function getPartyClass(party) {
  const partyMap = {
    '自民党': 'jiminto',
    '自由民主党': 'jiminto',
    '立憲民主党': 'rikken',
    '日本維新の会': 'ishin',
    '公明党': 'komei',
    '日本共産党': 'kyosan',
    '国民民主党': 'kokumin',
    'れいわ新選組': 'reiwa',
    '参政党': 'sanseitou',
    '社会民主党': 'shakai',
    '日本保守党': 'hoshu'
  };

  for (const [key, value] of Object.entries(partyMap)) {
    if (party && party.includes(key)) return value;
  }
  return 'other';
}

/**
 * 候補者表示
 */
function showCandidates(prefCode, districtNum) {
  const resultDiv = document.getElementById('candidates-result');
  const pref = districts.prefectures.find(p => p.code === prefCode);

  if (!pref) return;

  const districtName = pref.name.replace(/[都道府県]$/, '') + districtNum + '区';
  const uraganeMembers = findUragane(pref.name, districtNum);

  let html = `<h4 class="candidates-result__title">${pref.name} 第${districtNum}区</h4>`;

  if (uraganeMembers && uraganeMembers.length > 0) {
    html += '<p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--space-md);">この選挙区の注目候補者：</p>';

    uraganeMembers.forEach(member => {
      const partyClass = getPartyClass(member.party);
      html += `
        <div class="candidate-card candidate-card--uragane">
          <div class="candidate-card__party candidate-card__party--${partyClass}">${member.party || '無所属'}</div>
          <div class="candidate-card__info">
            <div class="candidate-card__name">${member.name}</div>
            <div class="candidate-card__meta">${member.faction || ''}</div>
          </div>
          <div class="candidate-card__warning">
            <span>⚠️</span>
            <span>裏金 ${member.amountDisplay || member.amount}</span>
          </div>
        </div>
      `;
    });
  } else {
    html += '<p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--space-md);">この選挙区に裏金議員データはありません</p>';
  }

  // 選挙ドットコムへのリンク
  html += `
    <div class="candidates-result__external">
      <a href="https://go2senkyo.com/shugiin/28030/prefecture/${prefCode}" target="_blank" rel="noopener">
        → 選挙ドットコムで全候補者を見る
      </a>
    </div>
  `;

  resultDiv.innerHTML = html;
}

/**
 * フォーム送信
 */
function setupFormHandler() {
  const form = document.getElementById('search-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const prefCode = parseInt(document.getElementById('prefecture-select').value);
    const districtNum = parseInt(document.getElementById('district-select').value);

    if (!prefCode || !districtNum) return;

    showCandidates(prefCode, districtNum);
  });
}

/**
 * 初期化
 */
document.addEventListener('DOMContentLoaded', async function() {
  await loadData();
  initPrefectureSelect();
  setupFormHandler();
});
