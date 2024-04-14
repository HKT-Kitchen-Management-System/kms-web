/**
* @description Returns an array with unique values based on the key provided
* @param a Array of objects
* @param key Key to be used to filter the array
* @returns Array of objects with unique values based on the key
* @example
* const data = [{ id: 1, name: 'a' }, { id: 2, name: 'b' }, { id: 1, name: 'c' }];
* const result = uniqBy(data, (item) => item.id);
* // Output: [{ id: 1, name: 'a' }, { id: 2, name: 'b' }]
 **/
export function uniqBy<T1, T2>(a: T1[], key: (item: T1) => T2): T1[] {
  var seen: any = {};
  return a.filter(function(item) {
    var k = key(item);
    return seen.hasOwnProperty(k) ? false : (seen[k] = true);
  })
}
