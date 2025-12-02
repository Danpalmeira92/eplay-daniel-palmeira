import Section from '../Section'

import { Item, Items } from './styles'

import hogwarts from '../../assets/images/image-galeria.png'

const Gallery = () => (
  <Section title="Galeria" background="black">
    <Items>
      <Item>
        <img src={hogwarts} alt="" />
      </Item>
      <Item>
        <img src={hogwarts} alt="" />
      </Item>
      <Item>
        <img src={hogwarts} alt="" />
      </Item>
      <Item>
        <img src={hogwarts} alt="" />
      </Item>
    </Items>
  </Section>
)

export default Gallery
