// The rules are independent of the interface and of any example solution.
export const SIZE = 16;
export const CORAL = 1, TEAL = 2;
export const emptyBoard = () => new Uint8Array(SIZE * SIZE);
export const at = (x,y) => y*SIZE+x;
export function neighbors(i) {
  const x=i%SIZE,y=Math.floor(i/SIZE);
  return [y>0?i-SIZE:-1,x<SIZE-1?i+1:-1,y<SIZE-1?i+SIZE:-1,x>0?i-1:-1];
}
export function counts(board) {
  let coral=0,teal=0; for(const v of board){if(v===CORAL)coral++;else if(v===TEAL)teal++;}
  return {coral,teal};
}
export function validate(board, edition) {
  if(board.length!==SIZE*SIZE || Array.from(board).some(v=>v!==0&&v!==CORAL&&v!==TEAL))return false;
  const {coral,teal}=counts(board);
  if(coral!==edition.coral||teal!==edition.teal)return false;
  let x0=SIZE,y0=SIZE,x1=-1,y1=-1,start=-1;
  for(let i=0;i<board.length;i++)if(board[i]){const x=i%SIZE,y=Math.floor(i/SIZE);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);start=i;}
  if(x0!==0||y0!==0||x1!==SIZE-1||y1!==SIZE-1)return false;
  for(let x=x0;x<=x1;x++)if(!board[at(x,y0)]||!board[at(x,y1)])return false;
  for(let y=y0;y<=y1;y++)if(!board[at(x0,y)]||!board[at(x1,y)])return false;
  for(let i=0;i<board.length;i++)if(board[i]){
    const n=neighbors(i).map(j=>j>=0&&!!board[j]); const degree=n.filter(Boolean).length;
    const straight=degree===2&&((n[0]&&n[2])||(n[1]&&n[3]));
    if(degree<2||(board[i]===CORAL&&!straight)||(board[i]===TEAL&&straight))return false;
  }
  const seen=new Set([start]), queue=[start];
  for(let k=0;k<queue.length;k++)for(const j of neighbors(queue[k]))if(j>=0&&board[j]&&!seen.has(j)){seen.add(j);queue.push(j);}
  return seen.size===coral+teal;
}
// Convert orthogonal structural lines to a colored solution for edition verification.
export function fromLines(lines) {
  const b=emptyBoard();
  for(const [x0,y0,x1,y1] of lines){if(x0!==x1&&y0!==y1)throw Error('Diagonal line');
    for(let y=Math.min(y0,y1);y<=Math.max(y0,y1);y++)for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)b[at(x,y)]=CORAL;}
  for(let i=0;i<b.length;i++)if(b[i]){const n=neighbors(i).map(j=>j>=0&&!!b[j]);const d=n.filter(Boolean).length;b[i]=d===2&&((n[0]&&n[2])||(n[1]&&n[3]))?CORAL:TEAL;}
  return b;
}
export function square(n){return [[0,0,n-1,0],[0,n-1,n-1,n-1],[0,0,0,n-1],[n-1,0,n-1,n-1]];}
export function shuffled(items,random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
