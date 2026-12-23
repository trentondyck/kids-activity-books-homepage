// Visitors in Canada get Amazon.ca as the main button and Amazon.com as the second link.
// "In Canada" is judged from the device's time zone, so nothing is sent to any outside service.
(function () {
  var zones = ('St_Johns Halifax Glace_Bay Moncton Goose_Bay Blanc-Sablon Toronto Montreal Nipigon Thunder_Bay ' +
    'Atikokan Iqaluit Pangnirtung Rankin_Inlet Resolute Winnipeg Rainy_River Regina Swift_Current Edmonton ' +
    'Cambridge_Bay Yellowknife Inuvik Creston Dawson_Creek Fort_Nelson Whitehorse Dawson Vancouver').split(' ');
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  if (tz.indexOf('Canada/') !== 0 && zones.indexOf(tz.replace('America/', '')) < 0) return;
  document.querySelectorAll('a.buy').forEach(function (a) {
    a.href = a.href.replace('amazon.com', 'amazon.ca');
    a.textContent = 'Buy on Amazon.ca';
  });
  document.querySelectorAll('a.other-store').forEach(function (a) {
    a.href = a.href.replace('amazon.ca', 'amazon.com');
    a.textContent = 'Also on Amazon.com';
  });
})();
