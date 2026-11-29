package expo.modules.fotobudkasystem

import android.os.Build
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class FotobudkaSystemModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("FotobudkaSystem")

    Function("getSystemVersion") {
      Build.VERSION.RELEASE
    }
  }
}