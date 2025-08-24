
import { getAboutData } from '../controllers/aboutController';

export default function About() {
  const data = getAboutData();
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {data.title}
      </Typography>
      <Typography>
        {data.message}
      </Typography>
    </Box>
  );
}
