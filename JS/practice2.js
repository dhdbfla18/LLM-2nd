// 케이스 A 코드
console.log('1,3,2');
console.log('1');
setTimeout(() => console.log('2'),0);
console.log('3');

// 케이스 B 코드
console.log('D,C,B,A')
setTimeout(()=> console.log('A'),2000);
setTimeout(()=> console.log('B'),1000);
setTimeout(()=> console.log('C'),0);
console.log('D');

// 케이스 C 코드
function fetchPosts(callback){
    setTimeout(function(){
        const posts = [
            {id: 1, title: '첫 번째 게시글'},
            {id: 2, title: '두 번째 게시글'},
        ];
        callback(posts);
    },1500);
};
    fetchPosts(function(posts) {
    console.log(posts);
    });