import Header from './components/Header';
import Footer from './components/Footer';
import BookCard from './components/BookCard';

import htmlCssWebDesign from './assets/html-css-web-design.jpg';
import htmlCssCoding from './assets/html-css-coding.jpg';
import sassTextbook from './assets/sass-textbook.jpg';
import javascriptIntro from './assets/javascript-intro.jpg';
import javascriptSuperIntro from './assets/javascript-super-intro.jpg';
import dokushuJavascript from './assets/dokushu-javascript.jpg';

const books = [
  {
    id: 1,
    title: "1冊ですべて身につくHTML＆CSSとWebデザイン入門講座",
    img: htmlCssWebDesign,
    author: "Mana",
    rating: 5,
    comment: "私が最初に学習した書籍です！フロントエンドの最初の入門書に最適。",
  },
  {
    id: 2,
    title: "プロの「引き出し」を増やす HTML+CSSコーディングの強化書 改訂2版",
    img: htmlCssCoding,
    author: "草野 あけみ",
    rating: 4,
    comment: "HTML/CSSの知識や表現の幅が広がりました。アクセシビリティにも配慮できるようになります。",
  },
  {
    id: 3,
    title: "Web制作者のためのSassの教科書 改訂3版",
    img: sassTextbook,
    author: "平澤 隆・森田 壮",
    rating: 4,
    comment: "Sassの書籍です。CSSをより便利で効率的に書けるようになります。",
  },
  {
    id: 4,
    title: "1冊ですべて身につくJavaScript入門講座",
    img: javascriptIntro,
    author: "Mana",
    rating: 5,
    comment: "Web制作に特化したJSの本。ローディング・スクロール連動アニメーションも学べます。",
  },
  {
    id: 5,
    title: "確かな力が身につくJavaScript「超」入門",
    img: javascriptSuperIntro,
    author: "狩野 祐東",
    rating: 5,
    comment: "JSを楽しく学べる本です。cookieやAPIの基礎にも触れられます。",
  },
  {
    id: 6,
    title: "独習JavaScript",
    img: dokushuJavascript,
    author: "CodeMafia（外村 将大）",
    rating: 4,
    comment: "JSの教科書。分厚いですが練習問題付きで、しっかり理解しながら進められます。",
  },
]

function App () {
  return(
    <>
      <Header />
      <main className="max-w-5xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-start gap-x-4 gap-y-2 mx-4 my-8">
          {books.map((book) => (
            <BookCard
              key={book.id}
              title={book.title}
              img={book.img}
              author={book.author}
              rating={book.rating}
              comment={book.comment}
            />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;