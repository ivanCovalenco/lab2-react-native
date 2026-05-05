const images = {
  javascript: require('../assets/images/javascript.png'),
  python: require('../assets/images/python.png'),
  typescript: require('../assets/images/typescript.png'),
  rust: require('../assets/images/rust.png'),
  go: require('../assets/images/go.png'),
  cpp: require('../assets/images/cpp.png'),
  java: require('../assets/images/java.png'),
  kotlin: require('../assets/images/kotlin.png'),
};

export default function getImage(key) {
  return images[key];
}
