import './Book.css';

export default function BookTable({book}) {
  return (
    <tr>
            <td>{book.bookName}</td>
            <td>{book.bookAutor}</td>
            <td>{book.bookYear}</td>
    </tr>
  );
}
