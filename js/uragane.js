/**
 * 選挙判断ツール 2026 - 裏金議員リスト
 */

let membersData = [];

/**
 * データを読み込む
 */
async function loadMembersData() {
  try {
    const response = await fetch('data/uragane.json');
    const data = await response.json();
    membersData = data.members;
    renderMembers(membersData);
  } catch (error) {
    console.error('データ読み込みエラー:', error);
    document.getElementById('member-list').innerHTML =
      '<p style="color: var(--warning);">データの読み込みに失敗しました。</p>';
  }
}

/**
 * 金額をフォーマット
 */
function formatAmount(amount) {
  if (!amount || amount === 0) return '不明';
  return (amount / 10000).toLocaleString() + '万円';
}

/**
 * 議員カードをレンダリング
 */
function renderMembers(members) {
  const container = document.getElementById('member-list');

  if (members.length === 0) {
    container.innerHTML = '<p>該当する議員がいません。</p>';
    return;
  }

  const html = members.map(member => `
    <article class="member-card">
      <div class="member-card__header">
        <h3 class="member-card__name">${member.name}</h3>
        <span class="member-card__kana">${member.kana}</span>
      </div>
      <div class="member-card__body">
        <div class="member-card__info">
          <div class="member-card__item">
            <span class="member-card__label">所属</span>
            <span class="member-card__value">${member.party}</span>
          </div>
          <div class="member-card__item">
            <span class="member-card__label">派閥</span>
            <span class="member-card__value">${member.faction}</span>
          </div>
          <div class="member-card__item">
            <span class="member-card__label">選挙区</span>
            <span class="member-card__value">${member.district || '比例単独'}</span>
          </div>
          <div class="member-card__item">
            <span class="member-card__label">裏金額</span>
            <span class="member-card__value member-card__amount">${member.amountDisplay || formatAmount(member.amount)}</span>
          </div>
          <div class="member-card__item">
            <span class="member-card__label">2024年</span>
            <span class="member-card__value">
              <span class="badge ${member.status2024 === '当選' ? 'badge--elected' : 'badge--lost'}">
                ${member.status2024}
              </span>
            </span>
          </div>
          <div class="member-card__item">
            <span class="member-card__label">2026年</span>
            <span class="member-card__value">
              <span class="badge badge--running">${member.status2026}</span>
            </span>
          </div>
          <div class="member-card__item">
            <span class="member-card__label">比例復活</span>
            <span class="member-card__value">${member.canHireiRecovery ? '可能' : '不可'}</span>
          </div>
          <div class="member-card__item">
            <span class="member-card__label">比例ブロック</span>
            <span class="member-card__value">${member.hireiBlock || '-'}</span>
          </div>
        </div>
      </div>
      ${member.note ? `<div class="member-card__footer">${member.note}</div>` : ''}
    </article>
  `).join('');

  container.innerHTML = html;
}

/**
 * フィルター適用
 */
function applyFilters() {
  const faction = document.getElementById('filter-faction').value;
  const status2024 = document.getElementById('filter-status2024').value;
  const hirei = document.getElementById('filter-hirei').value;

  let filtered = membersData;

  // 派閥フィルター
  if (faction) {
    filtered = filtered.filter(m => m.faction === faction);
  }

  // 2024年結果フィルター
  if (status2024) {
    filtered = filtered.filter(m => m.status2024 === status2024);
  }

  // 比例復活フィルター
  if (hirei) {
    const canHirei = hirei === 'true';
    filtered = filtered.filter(m => m.canHireiRecovery === canHirei);
  }

  renderMembers(filtered);
}

/**
 * フィルターのイベントリスナー設定
 */
function setupFilters() {
  const filterIds = ['filter-faction', 'filter-status2024', 'filter-hirei'];

  filterIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', applyFilters);
    }
  });
}

/**
 * 初期化
 */
document.addEventListener('DOMContentLoaded', function() {
  loadMembersData();
  setupFilters();
});
