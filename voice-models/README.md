# Voice models

The AI models that made the spoken lines in voices-*.js. The game does not need them; they are here so the
voices can be made again without downloading anything from another site.

| Folder | Model | Licence | Used for |
|---|---|---|---|
| kokoro | Kokoro-82M v1.0 (ONNX) and its voices file | Apache 2.0 (hexgrad/Kokoro-82M, kokoro-onnx MIT) | Hindi, American and British English |
| bengali-vits | Coqui TTS "bn/custom/vits-female" by mobassir94, sherpa-onnx package | Apache 2.0 | Bengali |

GitHub allows at most 100 MB per file, so the big files are split into parts. Join them before use:

Linux / macOS:
    cat kokoro/kokoro-v1.0.onnx.part* > kokoro-v1.0.onnx
    cat bengali-vits/vits-coqui-bn-custom_female.tar.bz2.part* > vits-coqui-bn-custom_female.tar.bz2

Windows (Command Prompt):
    copy /b kokoro\kokoro-v1.0.onnx.part00+kokoro\kokoro-v1.0.onnx.part01+kokoro\kokoro-v1.0.onnx.part02+kokoro\kokoro-v1.0.onnx.part03 kokoro-v1.0.onnx

Check with SHA256SUMS in each folder. The scripts that use them are in dev/tools (voices.py, voices-bn.py).
