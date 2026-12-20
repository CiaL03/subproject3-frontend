import { Stack, Button } from "react-bootstrap";
import '../css/Buttons.css'
// TODO: Add functions next() and previous() from assignment 5
export function Pagination({counter, setCounter, total, limit}) {
    const pages = Math.ceil(total / limit);
    return(
        <Stack direction="horizontal" className="d-flex justify-content-center" gap={3}>
            
            <Button className="button" variant="secondary" onClick={() => setCounter(prev(counter, pages))}>Previous Page</Button>
            {counter + 1}/{pages}
            <Button className='button' variant="secondary" onClick={() => setCounter(next(counter, pages))}>Next Page</Button>            

        </Stack>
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