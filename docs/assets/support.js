// 제작자 후원하기: 계좌를 적으면 계좌 창을 띄우고, 비어 있으면 버튼의 링크(Ko-fi)로 간다.
const ACCOUNT = { bank: '카카오뱅크', holder: '', number: '79421794867' };
if (ACCOUNT) {
  const box = document.createElement('dialog');
  box.className = 'give';
  box.innerHTML = `<h2>제작자 후원하기</h2><p>보내 주신 후원은 게임 개발에 쓰겠습니다. 고맙습니다.</p>
    <div class="acct"><span></span><b></b></div>
    <div class="row"><button type="button" class="btn support">계좌번호 복사</button><button type="button" class="btn ghost">닫기</button></div>
    <p>카드나 해외 결제는 <a href="https://ko-fi.com/baseballmanager27">Ko-fi</a>로 보내실 수 있습니다.</p>`;
  const [copy, close] = box.querySelectorAll('button');
  const no = box.querySelector('.acct b');
  box.querySelector('.acct span').textContent = [ACCOUNT.bank, ACCOUNT.holder].filter(Boolean).join(' · ');
  no.textContent = ACCOUNT.number;
  document.body.append(box);
  document.querySelectorAll('[data-give]').forEach((a) =>
    a.addEventListener('click', (e) => { e.preventDefault(); copy.textContent = '계좌번호 복사'; box.showModal(); }));
  close.addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(ACCOUNT.number); copy.textContent = '복사했습니다'; }
    catch { getSelection().selectAllChildren(no); copy.textContent = '번호를 직접 복사해 주세요'; }
  });
}
