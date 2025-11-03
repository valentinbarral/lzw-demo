# LZW Algorithm - Interactive Demo 📚

An educational and interactive web application to visualize step by step how the **LZW (Lempel-Ziv-Welch)** compression algorithm works.

## 🎯 Features

- **Step-by-step visualization**: Navigate forward and backward through each stage of the algorithm
- **Intuitive interface**: Modern and responsive design with visual highlighting of elements
- **Automatic mode**: Automatic playback of steps for demonstrations
- **Dynamic dictionary**: Visualize how the dictionary grows during compression
- **Emitted codes**: Shows generated codes with their binary representation
- **Real-time statistics**: Calculates compression ratio and sizes
- **Educational**: Clear explanations of each algorithm action

## 🚀 How to Use

1. Open the `index.html` file in your web browser
2. Enter the text you want to compress (default: "TOBEORNOTTOBEORNOT#")
3. Click **"Start Compression"** (Iniciar Compresión)
4. Use the controls to navigate:
   - **⬅️ Previous** (Anterior): Go back to previous step
   - **➡️ Next** (Siguiente): Advance to next step
   - **▶️ Auto**: Automatically play through steps
   - **🔄 Reset** (Reiniciar): Return to initial state

## 📖 About the LZW Algorithm

The **LZW** algorithm is a lossless compression method that:

1. **Initialization**: Starts with a dictionary containing all individual characters
2. **Processing**: Reads characters and searches for the longest sequence in the dictionary
3. **Emission**: Emits the code for that sequence and adds a new entry to the dictionary
4. **Bit expansion**: Increases the number of bits when the dictionary grows

## 🎨 Visual Elements

### Color Coding

- **Green**: Already processed characters
- **Yellow**: Current character being processed
- **Blue**: Sequence being evaluated
- **Gray**: Pending characters to process

### Panels

- **Current State**: Shows buffer (w), current character (K), candidate sequence (wK) and action
- **Dictionary**: Table with all codes and their corresponding sequences
- **Emitted Codes**: List of codes generated during compression
- **Statistics**: Information about sizes and compression ratio

## 🛠️ Technologies

- **HTML5**: Application structure
- **CSS3**: Modern styles with gradients and animations
- **JavaScript (Vanilla)**: Algorithm logic and interface management

## 📚 Educational Use

This application is ideal for:

- Data structures classes
- Data compression courses
- Introduction to encoding algorithms
- Self-learning of the LZW algorithm

## 🔧 Customization

You can modify:

- **Playback speed**: Change the value in `startAutoPlay()` (line ~400 in script.js)
- **Colors**: Modify CSS variables in `:root` (styles.css)
- **Initial dictionary**: Adjust initialization in `generateSteps()` (script.js)

## 📝 Notes

- The application runs completely in the browser, no server needed
- The initial dictionary is automatically built with unique characters from the text
- Bits per code increase dynamically according to dictionary size

## 🌐 Languages

The application interface supports:
- 🇬🇧 English
- 🇪🇸 Español (Spanish)
- 🇬🇱 Galego (Galician)

## 🤝 Contributions

This is an open-source educational tool. Feel free to:

- Report bugs
- Suggest improvements
- Add new functionalities
- Improve documentation

## 📄 License

This work is licensed under a [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

**Attribution**: Valentín Barral

You are free to:
- **Share** — copy and redistribute the material in any medium or format
- **Adapt** — remix, transform, and build upon the material for any purpose, even commercially

Under the following terms:
- **Attribution** — You must give appropriate credit to Valentín Barral, provide a link to the license, and indicate if changes were made.

---

**Enjoy learning about the LZW algorithm!** 🎓

---

## README en Español

# Algoritmo LZW - Demo Interactiva 📚

Una aplicación web educativa e interactiva para visualizar paso a paso el funcionamiento del algoritmo de compresión **LZW (Lempel-Ziv-Welch)**.

### 🎯 Características

- **Visualización paso a paso**: Navega hacia adelante y hacia atrás por cada etapa del algoritmo
- **Interfaz intuitiva**: Diseño moderno y responsive con destacado visual de elementos
- **Modo automático**: Reproducción automática de los pasos para demostraciones
- **Diccionario dinámico**: Visualiza cómo crece el diccionario durante la compresión
- **Códigos emitidos**: Muestra los códigos generados con su representación binaria
- **Estadísticas en tiempo real**: Calcula el ratio de compresión y tamaños
- **Educativo**: Explicaciones claras de cada acción del algoritmo

### 📄 Licencia

Este trabajo está bajo una licencia [Creative Commons Atribución 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.es).

**Atribución**: Valentín Barral
