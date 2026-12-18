package com.example.app;

import static org.junit.Assert.assertTrue;

import com.getcapacitor.BridgeActivity;
import org.junit.Test;

public class MainActivityTest {

    @Test
    public void hostsCapacitorBridge() {
        assertTrue(BridgeActivity.class.isAssignableFrom(MainActivity.class));
    }
}
