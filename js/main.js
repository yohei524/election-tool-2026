/**
 * 選挙判断ツール 2026 - 共通スクリプト
 */

// 投票日
const ELECTION_DATE = new Date('2026-02-08T00:00:00+09:00');

/**
 * カウントダウン表示を更新
 */
function updateCountdown() {
  const now = new Date();
  const diff = ELECTION_DATE - now;

  // 投票日を過ぎていたら
  if (diff <= 0) {
    document.getElementById('countdown-days').textContent = '本日';
    return;
  }

  // 残り日数を計算
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  const el = document.getElementById('countdown-days');
  if (el) {
    el.textContent = days + '日';
  }
}

/**
 * DOMContentLoaded
 */
document.addEventListener('DOMContentLoaded', function() {
  // カウントダウン初期化
  updateCountdown();

  // 1分ごとに更新（日をまたいだ時のため）
  setInterval(updateCountdown, 60000);
});
