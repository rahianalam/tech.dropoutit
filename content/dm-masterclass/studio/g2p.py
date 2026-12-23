import espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path())
try: EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
except AttributeError: EspeakWrapper.data_path=espeakng_loader.get_data_path()
from misaki import en,espeak
G=en.G2P(trf=False,british=True,fallback=espeak.EspeakFallback(british=True))
