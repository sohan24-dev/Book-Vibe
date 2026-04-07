
import Banner from '../../components/Homepage/Banner';
import AllBooks from './AllBooks';
import { BooksContext } from '../../context/BooksContext';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <AllBooks></AllBooks>
        </div>
    );
};

export default Home;