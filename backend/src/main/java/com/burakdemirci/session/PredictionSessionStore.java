package com.burakdemirci.session;

import org.springframework.stereotype.Component;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class PredictionSessionStore {

    private final Map<String, PredictionSession> sessions = new ConcurrentHashMap<>();

    public void save(PredictionSession session) {
        sessions.put(session.getSessionId(), session);
    }

    public PredictionSession get(String id) {
        return sessions.get(id);
    }

    public void remove(String id) {
        sessions.remove(id);
    }
}