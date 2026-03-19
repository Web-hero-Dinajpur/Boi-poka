import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../Utility/addToDb';
const ReadList = () => {
    const [readList, setReadList] = useState([]);
    const data = useLoaderData();
    // console.log(data)

    useEffect(() => {
        const storedBookData = getStoredBook();
        const ConvertedStrBk = storedBookData.map(id => parseInt(id));
        const myReadList = data?.filter(book => ConvertedStrBk.includes(book.bookId));
        // console.log(myReadList)
        setReadList(myReadList)

    }, [])

    return (
        < div className='my-12' >
            <Tabs>
                <TabList>
                    <Tab>Read Book List</Tab>
                    <Tab>My Wish List</Tab>
                </TabList>

                <TabPanel>
                    <h2>Read book list {readList.length}</h2>
                    {
                        readList.map(b=><s key={b.bookId}></s>)
                    }
                </TabPanel>
                <TabPanel>
                    <h2>My wish list</h2>
                </TabPanel>
            </Tabs>
        </div >
    );
};

export default ReadList;