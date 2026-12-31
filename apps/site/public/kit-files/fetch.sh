#!/bin/sh
# The keep list: fetch and verify. Usage: sh fetch.sh small|mid|all [folder]
set -eu
TIER=${1:-small}; DIR=${2:-./models}; mkdir -p "$DIR"
case "$TIER" in small) WANT="small";; mid) WANT="small mid";; all) WANT="small mid big";; *) echo "usage: sh fetch.sh small|mid|all [folder]"; exit 2;; esac
get() { # tier file sha256 address
  case " $WANT " in *" $1 "*) ;; *) return 0;; esac
  f="$DIR/$2"
  if [ -f "$f" ] && [ "$(shasum -a 256 "$f" | cut -d" " -f1)" = "$3" ]; then echo "ok       $2"; return 0; fi
  echo "fetching $2"; curl -L --fail -C - -o "$f" "$4"
  if [ "$(shasum -a 256 "$f" | cut -d" " -f1)" = "$3" ]; then echo "verified $2"; else echo "CHECKSUM DIFFERS: $2 is not the file that was tested. Keeping it as $2.differs"; mv "$f" "$f.differs"; exit 1; fi
}
get small "Spark-X2.6-1.7B-Q4_K_M.gguf" 7abd9859c10924be3c583945456fa9b25d0569484876105a7b7376f7938fffb7 "https://huggingface.co/XHToken/Spark-X2.6-1.7B-GGUF/resolve/main/Spark-X2.6-1.7B-Q4_K_M.gguf"
get small "Spark-X2.6-4B-Q4_K_M.gguf" 91cb2811aebb47ac916aa619d27d4cdd7f4143106b7917accb8ead4cd7f5cbd9 "https://huggingface.co/XHToken/Spark-X2.6-4B-GGUF/resolve/main/Spark-X2.6-4B-Q4_K_M.gguf"
get small "cohere-transcribe-2-nano-q4_k.gguf" 8371a9b6f043166d2775094de78bf070f949959abb5739be247c5300b8deb3b6 "https://huggingface.co/cstr/cohere-transcribe-2.0-nano-GGUF/resolve/main/cohere-transcribe-2-nano-q4_k.gguf"
get mid "Qwen3.5-9B-Q4_K_M.gguf" 03b74727a860a56338e042c4420bb3f04b2fec5734175f4cb9fa853daf52b7e8 "https://huggingface.co/unsloth/Qwen3.5-9B-GGUF/resolve/main/Qwen3.5-9B-Q4_K_M.gguf"
get mid "gpt-oss-20b-MXFP4.gguf" 27cd6c432c7672cb812a92f611cf3ba7bbc35928262bb1e1253ff4ee6ae35901 "https://huggingface.co/ggml-org/gpt-oss-20b-GGUF/resolve/main/gpt-oss-20b-MXFP4.gguf"
get big "Qwen3.6-35B-A3B-UD-Q3_K_XL.gguf" a832b9689925f1bd335bbe985cdfb06c36bf2cf268f4f8f6eceafa3ceb515617 "https://huggingface.co/unsloth/Qwen3.6-35B-A3B-GGUF/resolve/main/Qwen3.6-35B-A3B-UD-Q3_K_XL.gguf"
get big "ggml-large-v3-turbo.bin" 1fc70f774d38eb169993ac391eea357ef47c88757ef72ee5943879b7e8e2bc69 "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo.bin"
echo "done: $DIR"
