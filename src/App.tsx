
import Text from './components/text'
import AvatarIcon from './assets/Avatar.svg?react'
import CalendarioIcon from './assets/Calendario.svg?react'
import LixeiraIcon from './assets/Lixeira.svg?react'
import ManhaIcon from './assets/Manha.svg?react'
import NoiteIcon from './assets/Noite.svg?react'
import SetaBaixoIcon from './assets/SetaBaixo.svg?react'
import SetaDireitaIcon from './assets/SetaDireita.svg?react'
import SetaEsquerda from './assets/SetaEsquerda.svg?react'
import Tarde from './assets/Tarde.svg?react'
import Icon from './components/icon'

export default function App() {
  return (
    <div className="grid gap-3">
      <div className="flex flex-col gap-5">
        <Text family="secondary" variant="body-lg-bold" className="text-sepia-600 text-4xl">Adson Mozarty</Text>
        <Text family="secondary" variant="body-md-bold" className="text-sepia-900 text-4xl">Adson Mozarty</Text>
        <Text family="sans" variant="body-sm-bold" className="">Adson Mozarty</Text>
        <Text family="sans" variant="body-md" className="text-sepia-900 text-4xl">Adson Mozarty</Text>
        <Text family="sans" variant="body-sm" className="text-terracota-base">Adson Mozarty</Text>
        
        <hr/>

        <div className='flex gap-1'>
          <Icon svg={AvatarIcon} className="fill-sepia-900" animate/>
          <Icon svg={CalendarioIcon} className="fill-terracota-dark" animate/>
          <Icon svg={LixeiraIcon} className="fill-sepia-500" animate/>
          <Icon svg={ManhaIcon} className="fill-terracota-base"/>
          <Icon svg={NoiteIcon} className="fill-terracota-light"/>
          <Icon svg={SetaBaixoIcon} className="fill-sepia-200"/>
          <Icon svg={SetaDireitaIcon} className="fill-sepia-400"/>
          <Icon svg={SetaEsquerda} className="fill-sepia-700" animate/>
          <Icon svg={Tarde} className="fill-sepia-600" animate/>
        </div>
      </div>
    </div>
  )
}
