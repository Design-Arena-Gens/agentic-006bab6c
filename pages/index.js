import { useState, useRef } from 'react'
import Head from 'next/head'

export default function Home() {
  const [image1, setImage1] = useState(null)
  const [image2, setImage2] = useState(null)
  const [mergedImage, setMergedImage] = useState(null)
  const [orientation, setOrientation] = useState('horizontal')
  const canvasRef = useRef(null)

  const handleImageUpload = (e, setImage) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const img = new Image()
        img.onload = () => {
          setImage(img)
        }
        img.src = event.target.result
      }
      reader.readAsDataURL(file)
    }
  }

  const mergeImages = () => {
    if (!image1 || !image2) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width, height

    if (orientation === 'horizontal') {
      width = image1.width + image2.width
      height = Math.max(image1.height, image2.height)
      canvas.width = width
      canvas.height = height

      ctx.drawImage(image1, 0, 0)
      ctx.drawImage(image2, image1.width, 0)
    } else {
      width = Math.max(image1.width, image2.width)
      height = image1.height + image2.height
      canvas.width = width
      canvas.height = height

      ctx.drawImage(image1, 0, 0)
      ctx.drawImage(image2, 0, image1.height)
    }

    setMergedImage(canvas.toDataURL('image/png'))
  }

  const downloadImage = () => {
    if (!mergedImage) return

    const link = document.createElement('a')
    link.download = 'merged-image.png'
    link.href = mergedImage
    link.click()
  }

  return (
    <>
      <Head>
        <title>Gabungkan Gambar</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div style={styles.container}>
        <h1 style={styles.title}>Gabungkan 2 Gambar</h1>

        <div style={styles.controls}>
          <div style={styles.uploadSection}>
            <label style={styles.label}>
              Gambar 1:
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, setImage1)}
                style={styles.input}
              />
            </label>
            {image1 && (
              <img src={image1.src} alt="Preview 1" style={styles.preview} />
            )}
          </div>

          <div style={styles.uploadSection}>
            <label style={styles.label}>
              Gambar 2:
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, setImage2)}
                style={styles.input}
              />
            </label>
            {image2 && (
              <img src={image2.src} alt="Preview 2" style={styles.preview} />
            )}
          </div>
        </div>

        <div style={styles.orientationSection}>
          <label style={styles.label}>Orientasi:</label>
          <select
            value={orientation}
            onChange={(e) => setOrientation(e.target.value)}
            style={styles.select}
          >
            <option value="horizontal">Horizontal (Samping)</option>
            <option value="vertical">Vertikal (Atas-Bawah)</option>
          </select>
        </div>

        <button
          onClick={mergeImages}
          disabled={!image1 || !image2}
          style={{
            ...styles.button,
            ...((!image1 || !image2) && styles.buttonDisabled)
          }}
        >
          Gabungkan Gambar
        </button>

        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {mergedImage && (
          <div style={styles.resultSection}>
            <h2 style={styles.subtitle}>Hasil:</h2>
            <img src={mergedImage} alt="Merged" style={styles.resultImage} />
            <button onClick={downloadImage} style={styles.button}>
              Download Gambar
            </button>
          </div>
        )}
      </div>
    </>
  )
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px'
  },
  subtitle: {
    color: '#333',
    marginBottom: '15px'
  },
  controls: {
    display: 'flex',
    gap: '20px',
    marginBottom: '20px',
    flexWrap: 'wrap'
  },
  uploadSection: {
    flex: '1',
    minWidth: '300px',
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  label: {
    display: 'block',
    marginBottom: '10px',
    fontWeight: 'bold',
    color: '#555'
  },
  input: {
    display: 'block',
    marginTop: '8px',
    padding: '8px',
    width: '100%'
  },
  preview: {
    maxWidth: '100%',
    maxHeight: '200px',
    marginTop: '10px',
    border: '2px solid #ddd',
    borderRadius: '4px'
  },
  orientationSection: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  select: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    width: '100%',
    maxWidth: '300px',
    marginTop: '8px'
  },
  button: {
    backgroundColor: '#0070f3',
    color: 'white',
    padding: '12px 24px',
    fontSize: '16px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'block',
    margin: '0 auto 20px',
    transition: 'background-color 0.2s'
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    cursor: 'not-allowed'
  },
  resultSection: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  resultImage: {
    maxWidth: '100%',
    border: '2px solid #ddd',
    borderRadius: '4px',
    marginBottom: '20px'
  }
}
