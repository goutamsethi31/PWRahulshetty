Feature: Ecommerce validation

@Validation
@foo
Scenario Outline: Scenario Outline name: Placing the order
 Given  a login to Ecommerce2 application with "<username>" and password "<password>"
 Then Verify Error message is displayed

 Examples: 

    | username | password |
    | goutamsethi9583@gmail.com | 12345 |
    | goutamsetfdfdfhi9583@gmail.com | 1234567890 |