package online_exam_platform.enums;

public enum SessionStatus {

    IN_PROGRESS("In Progress"),
    SUBMITTED("Submitted"),
    AUTO_SUBMITTED("Auto Submitted"),
    EXPIRED("Expired");

    private final String value;

    SessionStatus(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}