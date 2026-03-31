import './App.css';
import { useState,useEffect } from 'react';
import Sidebar from './components/Sidebar';

function App() {
 
  function handleDelete(img){
    let filtered=images.filter((item)=>item!==img)
    setImages(filtered)
  }

  const [images, setImages] = useState([]);

  // useEffect(() => {
  //   fetch("http://localhost:4000/files")
  //     .then(res => res.json())
  //     .then(data => setImages(data));
  // }, []);
  return (

    <>
    <form className="App" method='post' action="http://localhost:4000/upload" encType="multipart/form-data">
      <input name='file' type='file'/>
      <button type='submit'>Upload</button>
      
    </form>

    <div>
       <h2>Uploaded Images</h2>
       <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {images.map((img, index) => (
          <div>
            <img
            key={img}
            src={`http://localhost:4000/uploads/${img}`}
            alt="uploaded"
            width="150"
          />
          <span>{`name ${img}`}</span>
          <button onClick={()=>handleDelete(img)}>delete</button>
            </div>
          
          
        ))}
      </div>
      <Sidebar/>
    </div>
    
    </>
    
  );
}

export default App;
