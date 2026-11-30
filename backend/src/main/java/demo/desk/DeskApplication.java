package demo.desk;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import java.time.LocalDate;
@SpringBootApplication
public class DeskApplication {
 public static void main(String[] args) { SpringApplication.run(DeskApplication.class,args); }
 @Bean CommandLineRunner seed(DeskRepository repo) {
  return args -> { if (repo.all().isEmpty()) {
  repo.insert("1",new DeskRecord.Input("Winter counter service briefing","Service editors","Service update","Draft","BRIEF-17",LocalDate.now().plusDays(2),"Check whether the winter exception survived the shorter draft.",1,4));
  repo.insert("2",new DeskRecord.Input("Venue policy synopsis","Venue policy team","Policy note","Comparing","BRIEF-18",LocalDate.now().plusDays(6),"The cancellation criteria are missing from the first version.",2,5));
  repo.insert("3",new DeskRecord.Input("Libraries staff briefing","Library operations","Internal briefing","Cleared","BRIEF-19",LocalDate.now().plusDays(10),"The editor restored the handoff and checked the remaining points.",0,6));
  repo.insert("4",new DeskRecord.Input("Market opening update","Market services","Service update","Draft","BRIEF-21",LocalDate.now().plusDays(14),"Look for omitted instructions about the alternate date.",1,4));
  repo.insert("5",new DeskRecord.Input("Collection eligibility note","Collection editors","Policy note","Comparing","BRIEF-22",LocalDate.now().plusDays(18),"Compare the draft eligibility wording with the original scope.",2,5));
  repo.insert("6",new DeskRecord.Input("Civic reception shift briefing","Reception team","Internal briefing","Cleared","BRIEF-23",LocalDate.now().plusDays(22),"The revised briefing includes every handoff from the approved source.",0,7));
  }};
 }
}
