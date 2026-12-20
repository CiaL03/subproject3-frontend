import CircularProgress from '@mui/joy/CircularProgress';
import Tooltip from '@mui/joy/Tooltip';


function OverallRating ({votes, average}) {
    return (
        <Tooltip title={votes ? `${votes} votes` : null}>
            <CircularProgress size='lg' determinate value={average * 10}>
                {average * 10}%
            </CircularProgress>
        </Tooltip>
    )
}

export default OverallRating;