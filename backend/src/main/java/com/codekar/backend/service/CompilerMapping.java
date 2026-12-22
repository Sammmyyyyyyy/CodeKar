package com.codekar.backend.service;

import com.codekar.backend.enums.Language;
import org.springframework.stereotype.Component;

@Component
public class CompilerMapping {
    public String getCompilerId(Language language){
        return switch (language){
            case JAVA -> "openjdk-25";
            case CPP -> "g++-15";
            case PYTHON -> "python-3.14";
            case C -> "gcc-15";
            case JS -> "nodejs-24";
        };
    }
}
