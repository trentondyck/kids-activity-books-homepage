// Sends each visitor to their own Amazon store: Canada -> Amazon.ca, UK/Ireland -> Amazon.co.uk,
// Australia/New Zealand -> Amazon.com.au, everyone else -> Amazon.com (the links as written in the HTML).
// The country is judged from the device's time zone, so nothing is sent to any outside service.
// a.buy is the main button; a.other-store is a second link to Amazon.com (or Amazon.ca for Amazon.com visitors).
(function () {
  var canada = ('St_Johns Halifax Glace_Bay Moncton Goose_Bay Blanc-Sablon Toronto Montreal Nipigon Thunder_Bay ' +
    'Atikokan Iqaluit Pangnirtung Rankin_Inlet Resolute Winnipeg Rainy_River Regina Swift_Current Edmonton ' +
    'Cambridge_Bay Yellowknife Inuvik Creston Dawson_Creek Fort_Nelson Whitehorse Dawson Vancouver').split(' ');
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}

  var store = null;
  if (tz.indexOf('Canada/') === 0 || (tz.indexOf('America/') === 0 && canada.indexOf(tz.slice(8)) >= 0)) store = 'ca';
  else if (/^(Europe\/(London|Belfast|Dublin|Guernsey|Isle_of_Man|Jersey)|GB|GB-Eire|Eire)$/.test(tz)) store = 'co.uk';
  else if (/^(Australia\/|Antarctica\/Macquarie$|Pacific\/(Auckland|Chatham)$|NZ$|NZ-CHAT$)/.test(tz)) store = 'com.au';
  if (!store) return;   // Amazon.com main button, Amazon.ca second link, as in the HTML

  var amazon = /amazon\.(com\.au|co\.uk|com|ca)\//;
  document.querySelectorAll('a.buy').forEach(function (a) {
    a.href = a.href.replace(amazon, 'amazon.' + store + '/');
    a.textContent = 'Buy on Amazon.' + store;
  });
  document.querySelectorAll('a.other-store').forEach(function (a) {
    a.href = a.href.replace(amazon, 'amazon.com/');
    a.textContent = 'Also on Amazon.com';
  });
})();
