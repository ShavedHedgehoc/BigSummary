export function formatTwoDatesDiffTimeToString(startDate: Date, endDate: Date) {
  const diff = Math.abs(new Date(endDate).getTime() - new Date(startDate).getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff - days * 1000 * 60 * 60 * 24) / (1000 * 60 * 60));
  const minutes = Math.floor((diff - days * 1000 * 60 * 60 * 24 - 60 * 60000 * hours) / 60000);
  const seconds = Math.trunc(
    (diff - days * 1000 * 60 * 60 * 24 - 60 * 60000 * hours - 60000 * minutes) / 1000,
  );

  return (
    (days ? days + ' сут., ' : '') +
    ('0' + hours).slice(-2) +
    ':' +
    ('0' + minutes).slice(-2) +
    ':' +
    ('0' + seconds).slice(-2)
  );
}
