import AccessoryView from './components/AccessoryView'
import CollectionView from './components/CollectionView'
import Cursor from './components/Cursor'
import DetailView from './components/DetailView'
import Header from './components/Header'
import { usePath } from './lib/router'

function SimpleView({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="view simple">
      <div className="stage" aria-hidden="true" />
      <Header />
      <div className="simple-body">
        <p className="info-counter">ORZR</p>
        <h1 className="info-title">{title}</h1>
        <span className="hairline" />
        <p className="info-copy jp">{copy}</p>
      </div>
    </div>
  )
}

export default function App() {
  const path = usePath()
  const itemMatch = path.match(/^\/item\/([^/]+)$/)

  return (
    <>
      {itemMatch ? (
        <DetailView slug={itemMatch[1]} />
      ) : path.startsWith('/accessory') ? (
        <AccessoryView />
      ) : path.startsWith('/journal') ? (
        <SimpleView title="JOURNAL" copy="コレクションの背景にある、素材と仕立ての記録。" />
      ) : path.startsWith('/about') ? (
        <SimpleView title="ABOUT" copy="ORZRは、余白と質感を軸にした日本のメンズウェアレーベルです。" />
      ) : (
        <CollectionView />
      )}
      <Cursor />
    </>
  )
}
