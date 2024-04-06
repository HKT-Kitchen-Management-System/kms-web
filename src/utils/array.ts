export function uniqBy(a: any[], key: any) {
  var seen: any = {};
  return a.filter(function(item) {
    var k = key(item);
    return seen.hasOwnProperty(k) ? false : (seen[k] = true);
  })
}


