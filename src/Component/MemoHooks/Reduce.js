export default function Reduce() {
  function findSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
    return sum;
  }
  let arr = [1, 2, 3, 4];
  //   console.log(findSum(arr));

  //   const output = arr.reduce((acc, curr) => {
  //     // acc = acc + curr;
  //     if (curr > acc) {
  //       acc = curr;
  //     }
  //     return acc;
  //   }, -1e9);

  //   console.log(output);

  const users = [
    { firstName: "donald", lastName: "trump", age: 75 },
    { firstName: "elon", lastName: "musk", age: 50 },
    { firstName: "lionel", lastName: "messi", age: 38 },
    { firstName: "rohit", lastName: "sharma", age: 38 },
  ];

  const result = users.reduce((acc, curr) => {
    if (curr?.age === 38) {
      acc.push(curr);
    }
    return acc;
  }, []);

  const output = users.reduce((acc, curr) => {
    acc[curr?.age] = (acc[curr?.age] || 0) + 1;
    return acc;
  }, {});

  console.log(output);

  return <div></div>;
}
