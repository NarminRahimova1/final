import product1 from '../assets/images/product1.webp'
import product2 from '../assets/images/product2.webp'
import product3 from '../assets/images/product3.webp'
import product4 from '../assets/images/product4.webp'
import product5 from '../assets/images/product5.webp'
import product6 from '../assets/images/product6.webp'
import product7 from '../assets/images/product7.webp'
import product8 from '../assets/images/product8.webp'
import product9 from '../assets/images/product9.webp'
import product10 from '../assets/images/product10.webp'
import product11 from '../assets/images/product11.webp'

const products = [
  {
    id: '1',
    title: 'Half sleeve T-shirt',
    price: 1110,
    image: product1,
    images: [product1, product2, product3, product4],
    hoverImage: product2,
    rating: null,
    sale: false,
    soldOut: false,
    oldPrice: null,
    color: 'Blue'
  },
  {
    id: '2',
    title: 'Brown hat craft',
    price: 944,
    image: product3,
    images: [product3, product1, product2],
    rating: 5,
    sale: false,
    soldOut: false,
    oldPrice: null,
    color: 'Brown'
  },
  {
    id: '3',
    title: 'Slim-Fit Formal Suit Blazer',
    price: 922,
    image: product4,
    images: [product4, product5, product2],
    hoverImage: product5,
    rating: 1,
    sale: false,
    soldOut: false,
    oldPrice: null,
    color: 'Gray'
  },
  {
    id: '4',
    title: 'Geometric Print Relaxed Fit Tee',
    price: 1300,
    image: product6,
    images: [product6, product1],
    rating: 5,
    sale: false,
    soldOut: false,
    oldPrice: null,
    color: 'Blue'
  },
  {
    id: '5',
    title: 'Retro Tie-Dye Color Splash T-Shirt',
    price: 938,
    image: product7,
    images: [product7, product8],
    hoverImage: product8,
    rating: null,
    sale: false,
    soldOut: false,
    oldPrice: null,
    color: 'Pink'
  },
  {
    id: '6',
    title: 'Floral Pattern Colorful Summer Tee',
    price: 1321,
    image: product9,
    images: [product9, product6, product1],
    rating: null,
    sale: true,
    soldOut: false,
    oldPrice: 1512,
    color: 'Blue'
  },
  {
    id: '7',
    title: 'Black hat craft',
    price: 751,
    image: product10,
    images: [product10],
    rating: null,
    sale: false,
    soldOut: false,
    oldPrice: null,
    color: 'Black'
  },
  {
    id: '8',
    title: 'Warm Fit-and-Flare Winter Dress with Fleece Lining',
    price: 1129,
    oldPrice: 1302,
    image: product11,
    images: [product11, product4, product8],
    hoverImage: product4,
    rating: 2,
    sale: true,
    soldOut: true,
    color: 'Pink'
  }
]

export default products