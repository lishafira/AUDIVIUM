# AUDIVIUM (Low-Pass Filter Audio Filtering) Version 1.0

A web application for local browser-based spectral analysis and audio noise reduction using the Web Audio API, FFT/spectrum plots, spectrograms, and using two LPF: Butterworth IIR (biquad cascade) and windowed-sinc FIR (Hann, Hamming, Blackman).

## Features
- Decodes audio to mono, normalizes amplitude to `[-1, 1]`, and trims recordings longer than 60 seconds to the first 60 seconds.
- **LPF Filter Comparison**:
  - **Butterworth IIR**: adjustable cutoff from `200–20000 Hz` and order (`2–10`).
  - **Windowed FIR**: adjustable cutoff and tap count from `21–301`, odd, and window function (`hann`, `hamming`, `blackman`).
  - Estimated SNR (dB) from the quietest frames and RMSE relative to the original signal.
  - Time-domain waveform, frequency spectrum with cutoff marker, and spectrogram views for the original, IIR, and FIR signals.
- Listen to each signal directly in the browser and download the filtered output as a `.wav` file.
- Supports Indonesian, English, and Simplified Chinese with `localStorage` persistence and URL query overrides (`?lang=en` or `?lang=zh`).
