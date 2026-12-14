function swAdmTab(t) {
  ['mem', 'pan', 'el', 'set', 'log'].forEach(x => {
    $('ap-' + x).classList.toggle('hidden', x !== t);
    $('at-' + x).className = 'btn bn ' + (x === t ? 'btn-green' : (x === 'log' ? 'btn-ghost' : 'btn-royal'));
  });
  if (t === 'el' && !$('ap-el').dataset.mounted) {
    $('ap-el').dataset.mounted = '1';
    mountElectionDesk('ap-el', { mode: 'master' });
  }
}
