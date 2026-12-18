package com.foodello.adyen

import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class AdyenPluginTest {
    @Test
    fun registersCardBridgeMethods() {
        val plugin = AdyenPlugin::class.java
        assertEquals("Adyen", plugin.getAnnotation(CapacitorPlugin::class.java)?.name)
        for (name in listOf("setCurrentPaymentMethods", "presentCardComponent", "hideComponent", "destroyComponent")) {
            val method = plugin.getMethod(name, PluginCall::class.java)
            assertTrue(name, method.isAnnotationPresent(PluginMethod::class.java))
        }
    }
}
