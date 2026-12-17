
// TODO: Add functions next() and previous() from assignment 5
export function Pagination({counter, setCounter, total}) {
    const pages = Math.ceil(total / 20);
    return(
        <div>
            <p>Page {counter + 1}/{pages}</p>
            <button onClick={() => setCounter(prev(counter, pages))}>Previous Page</button>
            <button onClick={() => setCounter(next(counter, pages))}>Next Page</button>            

        </div>
    );
}

function next(counter, len ) {
  if (counter === len - 1) {
    return 0;
  } else {
    return counter + 1;
  }
}

function prev(counter, len) {
  if (counter === 0) {
    return len - 1;
  } else {
    return counter - 1;
  }
}


export default Pagination