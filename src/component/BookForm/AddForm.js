import { useState } from 'react';
import BookTable from "../BookTable/Book";
import './AddForm.css'

export default function BookForm() {
    
    const[bookName, setName] = useState('');
    const[bookAutor, setAutor] = useState('');
    const[bookYear, setYear] = useState('');
    const[books, setbook] = useState([]);

    

   
    function FormHandling(e){
            e.preventDefault();
            if(!bookName || !bookAutor|| !bookYear) return ;
            const newBook = {
               id: books.length +1,
               bookName,
               bookAutor,
               bookYear
            };
            setbook([...books, newBook]); 

            setName("");
            setAutor("");
            setYear("");

    }
  return (
    <>
    <form className="book-form" onSubmit={FormHandling}>
      <div className="form-group">
        <label>Title</label>
        <input type="text" value={bookName} onChange={(e) =>setName(e.target.value)} />
      </div>

      <div className="form-group">
        <label>Author</label>
        <input type="text" value ={bookAutor} onChange={(e) =>setAutor(e.target.value)} />
      </div>

      <div className="form-group">
        <label>Year</label>
        <input type="number" value={bookYear} onChange={(e) =>setYear(e.target.value)} />
      </div>

      <button className="btn">Add Book</button>
    </form>
     <table className="book-table">
        <thead>
            <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
            </tr>
        </thead>

        <tbody>
            {books.map( book =>(
               <BookTable key={book.id} book ={book}/>
            ))}
        
        </tbody>
      </table>
    </>
  );
}
