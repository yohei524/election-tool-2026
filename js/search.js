/**
 * 選挙判断ツール 2026 - 郵便番号検索
 */

/**
 * 郵便番号のバリデーション
 */
function validatePostalCode(postal1, postal2) {
  // 数字のみかチェック
  if (!/^\d{3}$/.test(postal1)) {
    return { valid: false, message: '郵便番号の上3桁を正しく入力してください' };
  }
  if (!/^\d{4}$/.test(postal2)) {
    return { valid: false, message: '郵便番号の下4桁を正しく入力してください' };
  }
  return { valid: true };
}

/**
 * 選挙ドットコムの検索URLを生成
 */
function generateSearchUrl(postalCode) {
  // 選挙ドットコムの郵便番号検索
  // My選挙機能を利用
  return `https://go2senkyo.com/shugiin/28030`;
}

/**
 * 検索実行
 */
function performSearch(postal1, postal2) {
  const validation = validatePostalCode(postal1, postal2);

  if (!validation.valid) {
    alert(validation.message);
    return;
  }

  const postalCode = postal1 + postal2;
  const url = generateSearchUrl(postalCode);

  // 新しいタブで開く
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * 入力フィールドの自動フォーカス移動
 */
function setupAutoFocus() {
  const postal1 = document.getElementById('postal1');
  const postal2 = document.getElementById('postal2');

  if (!postal1 || !postal2) return;

  // 3桁入力したら次のフィールドへ
  postal1.addEventListener('input', function(e) {
    // 数字以外を除去
    this.value = this.value.replace(/\D/g, '');

    if (this.value.length >= 3) {
      postal2.focus();
    }
  });

  // 下4桁の入力制限
  postal2.addEventListener('input', function(e) {
    this.value = this.value.replace(/\D/g, '');
  });

  // Enterで検索
  postal2.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.getElementById('search-form').dispatchEvent(new Event('submit'));
    }
  });
}

/**
 * フォーム送信ハンドラ
 */
function setupFormHandler() {
  const form = document.getElementById('search-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const postal1 = document.getElementById('postal1').value;
    const postal2 = document.getElementById('postal2').value;

    performSearch(postal1, postal2);
  });
}

/**
 * 初期化
 */
document.addEventListener('DOMContentLoaded', function() {
  setupAutoFocus();
  setupFormHandler();
});
